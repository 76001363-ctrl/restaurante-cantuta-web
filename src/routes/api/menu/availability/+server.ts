import { json } from '@sveltejs/kit';
import { menuProducts, type MenuProduct } from '$lib/menu';
import { normalizeStaffRole, normalizeStaffRoles } from '$lib/staffRoles';
import {
  getLocalProducts,
  setLocalProductAvailability
} from '$lib/server/restaurantStore';
import type { RequestHandler } from './$types';

function mapDbProduct(row: Record<string, unknown>, fallback: MenuProduct): MenuProduct {
  return {
    ...fallback,
    available: typeof row.available === 'boolean' ? row.available : fallback.available
  };
}

export const GET: RequestHandler = async ({ locals }) => {
  if (!locals.supabase) {
    if (locals.authMode !== 'demo') {
      return json({ message: 'Supabase no está conectado; no se consultó el menú.' }, { status: 503 });
    }
    return json({ products: getLocalProducts() });
  }

  try {
    const { data, error } = await locals.supabase
      .from('menu_items')
      .select('id, name, category, price, image, available');
    if (error) {
      console.error('No se pudo consultar la disponibilidad en Supabase:', error.message);
      return json({ message: 'No se pudo consultar la disponibilidad del menú.' }, { status: 503 });
    }

    const databaseProducts = new Map(
      (data ?? []).map((row) => [String(row.id), row as Record<string, unknown>])
    );
    return json({
      products: menuProducts.map((fallback) => {
        const row = databaseProducts.get(fallback.id);
        return row ? mapDbProduct(row, fallback) : fallback;
      })
    });
  } catch (error) {
    console.error('Falló la consulta de disponibilidad:', error);
    return json({ message: 'No se pudo consultar la disponibilidad del menú.' }, { status: 503 });
  }
};

export const PATCH: RequestHandler = async ({ locals, request }) => {
  const roles = locals.user
    ? normalizeStaffRoles([locals.user.app_metadata.role, locals.user.app_metadata.roles])
    : normalizeStaffRoles(locals.demoRole);
  if (!roles.includes('admin')) {
    return json({ message: 'Solo administración puede cambiar la disponibilidad del menú.' }, { status: 403 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return json({ message: 'La solicitud de disponibilidad no es válida.' }, { status: 400 });
  }

  if (
    typeof body !== 'object' ||
    body === null ||
    !('id' in body) ||
    typeof body.id !== 'string' ||
    !('available' in body) ||
    typeof body.available !== 'boolean'
  ) {
    return json({ message: 'Indica el plato y su disponibilidad.' }, { status: 400 });
  }

  if (!locals.supabase) {
    if (locals.authMode !== 'demo') {
      return json({ message: 'Supabase no está configurado. No se guardaron cambios.' }, { status: 503 });
    }
    if (!menuProducts.some((item) => item.id === body.id)) {
      return json({ message: 'El plato indicado no existe.' }, { status: 404 });
    }
    const updated = setLocalProductAvailability(body.id, body.available);
    return json({ product: updated });
  }

  try {
    const { data, error } = await locals.supabase
      .from('menu_items')
      .update({ available: body.available })
      .eq('id', body.id)
      .select('id, name, category, price, image, available')
      .maybeSingle();

    if (error) {
      console.error('No se pudo actualizar disponibilidad en Supabase:', error.message);
      return json({ message: 'No se pudo actualizar el estado del plato.' }, { status: 503 });
    }
    if (!data) return json({ message: 'El plato indicado no existe.' }, { status: 404 });

    const fallback = menuProducts.find((item) => item.id === data.id) ?? {
      id: data.id,
      nombre: data.name,
      precio: Number(data.price),
      imagen: data.image,
      categoria: 'Comidas' as const,
      tipoMenu: 'Fondos' as const,
      available: data.available
    };
    return json({ product: mapDbProduct(data, fallback) });
  } catch (error) {
    console.error('Falló la actualización de disponibilidad:', error);
    return json({ message: 'No se pudo actualizar el estado del plato.' }, { status: 503 });
  }
};
