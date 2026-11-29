import type { UserRole } from '@/models/userRole';

// **************************************
// MARK: - CHECK CONTENT MANAGEMENT PERMISSION
// **************************************

export function canManageContent(role: UserRole | undefined) {
  return role === 'admin' || role === 'superadmin';
}

// **************************************
// MARK: - CHECK PLATFORM MANAGEMENT PERMISSION
// **************************************

export function canManagePlatform(role: UserRole) {
  return role === 'superadmin';
}
