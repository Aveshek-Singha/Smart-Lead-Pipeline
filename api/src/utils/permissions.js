export function userId(user) {
  return String(user?._id || user?.id || '');
}

export function assignedUserId(lead) {
  return String(lead?.assignedTo?._id || lead?.assignedTo || '');
}

export function canAccessLead(user, lead) {
  if (user?.role === 'admin') return true;
  if (user?.role !== 'sales') return false;
  return userId(user) === assignedUserId(lead);
}

export function canDeleteLead(user) {
  return user?.role === 'admin';
}
