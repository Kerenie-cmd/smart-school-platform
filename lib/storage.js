// Safe localStorage helpers.
// Everything is wrapped in try/catch because localStorage can be unavailable
// (for example during Server Component rendering or when storage is disabled).

export const STORAGE_KEYS = {
  USERS: "smartSchool_users",
  CURRENT_USER: "smartSchool_currentUser",
  QUIZ_RESULTS: "smartSchool_quizResults",
  COMPLETED_LESSONS: "smartSchool_completedLessons",
  ACTIVITIES: "smartSchool_activities",
  ADMIN_PAPERS: "smartSchool_adminPapers",
  ADMIN_MATERIALS: "smartSchool_adminMaterials",
};

export function readStorage(key, fallback) {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch (error) {
    console.warn(`Could not read ${key} from localStorage:`, error);
    return fallback;
  }
}

export function writeStorage(key, value) {
  if (typeof window === "undefined") return false;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (error) {
    console.warn(`Could not save ${key} to localStorage:`, error);
    return false;
  }
}

export function removeStorage(key) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(key);
  } catch (error) {
    console.warn(`Could not remove ${key} from localStorage:`, error);
  }
}

// --- Student accounts ---
export function getUsers() {
  return readStorage(STORAGE_KEYS.USERS, []);
}

export function saveUsers(users) {
  return writeStorage(STORAGE_KEYS.USERS, users);
}

export function getCurrentUser() {
  return readStorage(STORAGE_KEYS.CURRENT_USER, null);
}

export function setCurrentUser(user) {
  if (!user) {
    removeStorage(STORAGE_KEYS.CURRENT_USER);
    return;
  }
  // Never save the password hash/value in the active session object.
  const { passwordHash, ...safeUser } = user;
  return writeStorage(STORAGE_KEYS.CURRENT_USER, safeUser);
}

export function logoutUser() {
  removeStorage(STORAGE_KEYS.CURRENT_USER);
}

export function deleteUser(id) {
  const users = getUsers();
  const updated = users.filter((user) => user.id !== id);
  saveUsers(updated);
  if (getCurrentUser()?.id === id) {
    removeStorage(STORAGE_KEYS.CURRENT_USER);
  }
  return updated;
}

// --- Progress and results ---
export function getQuizResults() {
  return readStorage(STORAGE_KEYS.QUIZ_RESULTS, []);
}

export function addQuizResult(result) {
  const results = getQuizResults();
  const updated = [result, ...results];
  writeStorage(STORAGE_KEYS.QUIZ_RESULTS, updated);
  return updated;
}

export function getCompletedLessons() {
  return readStorage(STORAGE_KEYS.COMPLETED_LESSONS, []);
}

export function markLessonCompleted(lessonId) {
  const completed = getCompletedLessons();
  if (!completed.includes(lessonId)) {
    const updated = [...completed, lessonId];
    writeStorage(STORAGE_KEYS.COMPLETED_LESSONS, updated);
    return updated;
  }
  return completed;
}

export function getActivities() {
  return readStorage(STORAGE_KEYS.ACTIVITIES, []);
}

export function addActivity(activity) {
  const activities = getActivities();
  const updated = [{ ...activity, timestamp: new Date().toISOString() }, ...activities].slice(0, 50);
  writeStorage(STORAGE_KEYS.ACTIVITIES, updated);
  return updated;
}

// --- Administrator uploads (past papers and study notes) ---
// PDFs are converted to Data URLs (base64) so they can be viewed and downloaded
// without a server. localStorage has a small quota (~5 MB), so files are limited
// in size by the admin form. A server-backed deployment would store PDFs in
// server or cloud file storage.
export function getAdminPapers() {
  return readStorage(STORAGE_KEYS.ADMIN_PAPERS, []);
}

export function addAdminPaper(paper) {
  const papers = getAdminPapers();
  const updated = [paper, ...papers];
  if (!writeStorage(STORAGE_KEYS.ADMIN_PAPERS, updated)) {
    throw new Error("Browser storage is full. Try a smaller PDF (under 1 MB).");
  }
  return updated;
}

export function deleteAdminPaper(id) {
  const updated = getAdminPapers().filter((item) => item.id !== id);
  writeStorage(STORAGE_KEYS.ADMIN_PAPERS, updated);
  return updated;
}

export function getAdminMaterials() {
  return readStorage(STORAGE_KEYS.ADMIN_MATERIALS, []);
}

export function addAdminMaterial(material) {
  const materials = getAdminMaterials();
  const updated = [material, ...materials];
  if (!writeStorage(STORAGE_KEYS.ADMIN_MATERIALS, updated)) {
    throw new Error("Browser storage is full. Try a smaller PDF (under 1 MB).");
  }
  return updated;
}

export function deleteAdminMaterial(id) {
  const updated = getAdminMaterials().filter((item) => item.id !== id);
  writeStorage(STORAGE_KEYS.ADMIN_MATERIALS, updated);
  return updated;
}
