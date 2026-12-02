import { json } from '@sveltejs/kit';
import { getSupabaseAdminClient } from '$lib/server/supabaseAdmin';
import { normalizeStaffRoles } from '$lib/staffRoles';
import type { RequestHandler } from './$types';

const staffRoles = new Set(['admin', 'mesero', 'cocina', 'caja']);
const demoEmail = 'demo@cantuta.pe';

export const POST: RequestHandler = async ({ locals, request, url }) => {
  const requesterRoles = normalizeStaffRoles([
    locals.user?.app_metadata.role,
    locals.user?.app_metadata.roles
  ]);
  if (!locals.user || !requesterRoles.includes('admin')) {
    return json({ message: 'Solo un administrador autenticado puede crear cuentas de personal.' }, { status: 403 });
  }

  if (!locals.supabase || locals.authMode !== 'supabase') {
    return json({ message: 'La autenticación de Supabase no está disponible.' }, { status: 503 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return json({ message: 'La solicitud de invitación no es válida.' }, { status: 400 });
  }

  if (typeof body !== 'object' || body === null) {
    return json({ message: 'Completa el nombre, correo y rol del personal.' }, { status: 400 });
  }

  const name = 'nombre' in body && typeof body.nombre === 'string' ? body.nombre.trim() : '';
  const email = 'correo' in body && typeof body.correo === 'string' ? body.correo.trim().toLowerCase() : '';
  const requestedRoles = 'roles' in body ? body.roles : 'rol' in body ? [body.rol] : [];
  const roles = normalizeStaffRoles(requestedRoles);
  if (name.length < 2 || name.length > 100) {
    return json({ message: 'El nombre debe tener entre 2 y 100 caracteres.' }, { status: 400 });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) {
    return json({ message: 'Ingresa un correo electrónico válido.' }, { status: 400 });
  }
  if (email === demoEmail) {
    return json({ message: 'La cuenta demo es pública y no puede recibir permisos de personal. Usa un correo personal.' }, { status: 400 });
  }
  if (
    !Array.isArray(requestedRoles) ||
    roles.length !== requestedRoles.length ||
    roles.some((role) => !staffRoles.has(role)) ||
    (roles.includes('admin') && roles.length > 1)
  ) {
    return json({ message: 'Selecciona uno o más perfiles válidos; Administrador debe asignarse por separado.' }, { status: 400 });
  }
  if (!roles.length) {
    return json({ message: 'Selecciona al menos un perfil para la cuenta.' }, { status: 400 });
  }

  const adminClient = getSupabaseAdminClient();
  if (!adminClient) {
    return json({
      message: 'Falta configurar SUPABASE_SERVICE_ROLE_KEY en el entorno privado del servidor.'
    }, { status: 503 });
  }

  try {
    const { data: existingUsers, error: listError } = await adminClient.auth.admin.listUsers({
      page: 1,
      perPage: 1000
    });
    if (listError) {
      console.error('No se pudo comprobar si ya existe la cuenta del personal:', listError.message);
      return json({ message: 'No se pudo comprobar la cuenta del personal.' }, { status: 503 });
    }

    let user = existingUsers.users.find((candidate) => candidate.email?.toLowerCase() === email) ?? null;
    const updatedExisting = Boolean(user);
    if (!user) {
      const { data: invitation, error: inviteError } = await adminClient.auth.admin.inviteUserByEmail(email, {
        data: { full_name: name },
        redirectTo: new URL('/auth/login', url.origin).toString()
      });

      if (inviteError) {
        console.error('Supabase no pudo invitar al miembro del personal:', inviteError.message);
        return json(
          { message: inviteError.status === 422 ? 'No se pudo crear la invitación para esa cuenta.' : 'No se pudo enviar la invitación.' },
          { status: inviteError.status === 422 ? 409 : 503 }
        );
      }
      user = invitation.user;
    }

    if (!user) {
      console.error('Supabase no devolvió la cuenta invitada.');
      return json({ message: 'Supabase no devolvió la cuenta del personal.' }, { status: 502 });
    }

    const { role: _previousRole, roles: _previousRoles, ...otherMetadata } = user.app_metadata;
    const appMetadata = roles.length === 1
      ? { ...otherMetadata, role: roles[0], roles }
      : { ...otherMetadata, roles };
    const { error: roleError } = await adminClient.auth.admin.updateUserById(user.id, {
      app_metadata: appMetadata
    });
    if (roleError) {
      console.error('No se pudieron asignar los perfiles a la cuenta:', roleError.message);
      if (!updatedExisting) {
        const { error: cleanupError } = await adminClient.auth.admin.deleteUser(user.id);
        if (cleanupError) {
          console.error('No se pudo eliminar la invitación sin perfiles:', cleanupError.message);
        }
      }
      return json({ message: 'No se pudieron asignar los perfiles a la cuenta.' }, { status: 503 });
    }

    return json({ success: true, email, roles, updatedExisting }, { status: updatedExisting ? 200 : 201 });
  } catch (error) {
    console.error('Falló la creación de la cuenta del personal:', error);
    return json({ message: 'No se pudo crear la cuenta del personal.' }, { status: 503 });
  }
};
