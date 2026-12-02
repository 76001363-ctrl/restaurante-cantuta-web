import { isRedirect, redirect } from '@sveltejs/kit';
import { normalizeTable } from '$lib/menu';
import { normalizeStaffRole, normalizeStaffRoles } from '$lib/staffRoles';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = ({ locals, url }) => {
  try {
    const requestedWaiterMode = url.searchParams.get('modo') === 'mesero';
    const staffRoles = locals.user
      ? normalizeStaffRoles([locals.user.app_metadata.role, locals.user.app_metadata.roles])
      : normalizeStaffRoles(locals.demoRole);
    if (requestedWaiterMode && !staffRoles.includes('mesero')) {
      redirect(303, '/auth/login?error=staff_not_authorized');
    }

    return {
      customer: requestedWaiterMode ? locals.customer ?? null : null,
      mesaInicial: normalizeTable(url.searchParams.get('mesa')),
      meseroMode: requestedWaiterMode && staffRoles.includes('mesero')
    };
  } catch (error) {
    if (isRedirect(error)) throw error;
    console.error('No se pudieron cargar los datos de comensal:', error);
    throw error;
  }
};
