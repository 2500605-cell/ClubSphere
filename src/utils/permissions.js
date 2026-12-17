
export function isAdmin(user) {
  return user?.role === "admin";
}

export function isPresident(user) {
  return user?.role === "president";
}

export function isStudent(user) {
  return user?.role === "student";
}

export function canManageSociety(user, clubId) {
  if (!user) return false;

  // Admin can manage every society.
  if (isAdmin(user)) {
    return true;
  }

  // President can manage only their assigned society.
  if (isPresident(user)) {
    return (
      user.assignedClubId !== undefined &&
      user.assignedClubId !== null &&
      String(user.assignedClubId) === String(clubId)
    );
  }

  return false;
}

export function canManageAnnouncement(user, announcement) {
  if (!announcement) return false;

  return canManageSociety(user, announcement.clubId);
}