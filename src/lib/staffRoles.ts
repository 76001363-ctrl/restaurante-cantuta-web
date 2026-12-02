export type StaffRole = 'admin' | 'cocina' | 'mesero' | 'caja';

export type StaffOrderAction =
  | 'start_preparing'
  | 'ready'
  | 'serve'
  | 'request_bill'
  | 'confirm'
  | 'complete';

export function normalizeStaffRole(value: unknown): StaffRole | null {
  if (value === 'admin' || value === 'cocina') return value;
  if (value === 'mesero' || value === 'mesera' || value === 'moza') return 'mesero';
  if (value === 'caja' || value === 'cajas') return 'caja';
  return null;
}

export function normalizeStaffRoles(value: unknown): StaffRole[] {
  const values = (Array.isArray(value) ? value : [value])
    .flatMap((item) => Array.isArray(item) ? item : [item]);
  return [...new Set(values.map(normalizeStaffRole).filter((role): role is StaffRole => role !== null))];
}

export function canAccessStaffRole(
  _email: unknown,
  assignedRoles: unknown,
  requestedRole: StaffRole | null
): boolean {
  if (!requestedRole) return false;
  const roles = normalizeStaffRoles(assignedRoles);
  return roles.includes('admin') || roles.includes(requestedRole);
}

export function canPerformStaffOrderAction(
  role: StaffRole | StaffRole[],
  action: StaffOrderAction
): boolean {
  const roles = Array.isArray(role) ? role : [role];
  return roles.some((assignedRole) => {
    if (assignedRole === 'admin') return true;
    if (assignedRole === 'cocina') return action === 'start_preparing' || action === 'ready';
    if (assignedRole === 'mesero') return action === 'serve' || action === 'request_bill';
    return assignedRole === 'caja' && (action === 'confirm' || action === 'complete');
  });
}
