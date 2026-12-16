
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

  if (isAdmin(user)) {
    return true;
  }

  if (isPresident(user)) {
    return (
      String(user.assignedClubId) === String(clubId) &&
      user.assignedClubId !== undefined &&
      user.assignedClubId !== null
    );
  }

  return false;
}

export function canManageAnnouncement(user, announcement) {
  if (!announcement) return false;

  return canManageSociety(user, announcement.clubId);
}
