// Storage utilities for localStorage operations

export const STORAGE_KEYS = {
  TASKS: 'taskBoard_tasks',
  ACTIVITY_LOG: 'taskBoard_activityLog',
  REMEMBER_ME: 'taskBoard_rememberMe',
  IS_LOGGED_IN: 'taskBoard_isLoggedIn',
  USERS: 'taskBoard_users',
  CURRENT_USER: 'taskBoard_currentUser',
};

// Safe localStorage getter
export const getStorageItem = (key, defaultValue = null) => {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultValue;
  } catch (error) {
    console.error(`Error reading from localStorage key "${key}":`, error);
    return defaultValue;
  }
};

// Safe localStorage setter
export const setStorageItem = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error(`Error writing to localStorage key "${key}":`, error);
  }
};

// Remove item from localStorage
export const removeStorageItem = (key) => {
  try {
    localStorage.removeItem(key);
  } catch (error) {
    console.error(`Error removing localStorage key "${key}":`, error);
  }
};

// Get tasks from storage
export const getTasks = () => {
  return getStorageItem(STORAGE_KEYS.TASKS, []);
};

// Save tasks to storage
export const saveTasks = (tasks) => {
  setStorageItem(STORAGE_KEYS.TASKS, tasks);
};

// Get activity log from storage
export const getActivityLog = () => {
  return getStorageItem(STORAGE_KEYS.ACTIVITY_LOG, []);
};

// Save activity log to storage
export const saveActivityLog = (log) => {
  setStorageItem(STORAGE_KEYS.ACTIVITY_LOG, log);
};

// Add activity log entry
export const addActivityLog = (action, taskTitle) => {
  const log = getActivityLog();
  const newEntry = {
    id: Date.now(),
    action,
    taskTitle,
    timestamp: new Date().toISOString(),
  };
  const updatedLog = [newEntry, ...log].slice(0, 100); // Keep last 100 entries
  saveActivityLog(updatedLog);
  return updatedLog;
};

// Check if user is logged in
export const isLoggedIn = () => {
  return getStorageItem(STORAGE_KEYS.IS_LOGGED_IN, false);
};

// Set login status
export const setLoggedIn = (status) => {
  setStorageItem(STORAGE_KEYS.IS_LOGGED_IN, status);
};

// Get remember me status
export const getRememberMe = () => {
  return getStorageItem(STORAGE_KEYS.REMEMBER_ME, false);
};

// Set remember me status
export const setRememberMe = (status) => {
  setStorageItem(STORAGE_KEYS.REMEMBER_ME, status);
};

// User management functions
export const getUsers = () => {
  const users = getStorageItem(STORAGE_KEYS.USERS, []);
  // Initialize with demo user if no users exist
  if (users.length === 0) {
    const demoUser = {
      email: 'intern@demo.com',
      password: 'intern123',
      name: 'Demo User',
      createdAt: new Date().toISOString(),
    };
    setStorageItem(STORAGE_KEYS.USERS, [demoUser]);
    return [demoUser];
  }
  return users;
};

export const registerUser = (email, password, name) => {
  const users = getUsers();
  // Check if user already exists
  if (users.some((u) => u.email === email)) {
    return { success: false, error: 'User with this email already exists' };
  }
  const newUser = {
    email,
    password, // In production, this should be hashed
    name: name || email.split('@')[0],
    createdAt: new Date().toISOString(),
  };
  const updatedUsers = [...users, newUser];
  setStorageItem(STORAGE_KEYS.USERS, updatedUsers);
  return { success: true, user: newUser };
};

export const authenticateUser = (email, password) => {
  const users = getUsers();
  const user = users.find((u) => u.email === email && u.password === password);
  if (user) {
    setStorageItem(STORAGE_KEYS.CURRENT_USER, { email: user.email, name: user.name });
    return { success: true, user };
  }
  return { success: false, error: 'Invalid email or password' };
};

export const getCurrentUser = () => {
  return getStorageItem(STORAGE_KEYS.CURRENT_USER, null);
};

export const clearCurrentUser = () => {
  removeStorageItem(STORAGE_KEYS.CURRENT_USER);
};

// Clear all data
export const clearAllData = () => {
  removeStorageItem(STORAGE_KEYS.TASKS);
  removeStorageItem(STORAGE_KEYS.ACTIVITY_LOG);
  removeStorageItem(STORAGE_KEYS.IS_LOGGED_IN);
  removeStorageItem(STORAGE_KEYS.REMEMBER_ME);
  // Note: We don't clear users to preserve registered accounts
};
