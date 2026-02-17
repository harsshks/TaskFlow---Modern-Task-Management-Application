// Task filtering and sorting utilities

/**
 * Filter tasks by search query (searches in title)
 * @param {Array} tasks - Array of task objects
 * @param {string} searchQuery - Search string
 * @returns {Array} Filtered tasks
 */
export const filterTasksBySearch = (tasks, searchQuery) => {
  if (!searchQuery || searchQuery.trim() === '') {
    return tasks;
  }
  const query = searchQuery.toLowerCase().trim();
  return tasks.filter(task => 
    task.title.toLowerCase().includes(query)
  );
};

/**
 * Filter tasks by priority
 * @param {Array} tasks - Array of task objects
 * @param {string} priority - Priority filter ('Low', 'Med', 'High', or 'All')
 * @returns {Array} Filtered tasks
 */
export const filterTasksByPriority = (tasks, priority) => {
  if (!priority || priority === 'All') {
    return tasks;
  }
  return tasks.filter(task => task.priority === priority);
};

/**
 * Sort tasks by due date (empty dates at the bottom)
 * @param {Array} tasks - Array of task objects
 * @returns {Array} Sorted tasks
 */
export const sortTasksByDueDate = (tasks) => {
  return [...tasks].sort((a, b) => {
    // Tasks without due dates go to the bottom
    if (!a.dueDate && !b.dueDate) return 0;
    if (!a.dueDate) return 1;
    if (!b.dueDate) return -1;
    
    // Sort by date (earliest first)
    return new Date(a.dueDate) - new Date(b.dueDate);
  });
};

/**
 * Apply all filters and sorting to tasks
 * @param {Array} tasks - Array of task objects
 * @param {Object} filters - Filter options { searchQuery, priority }
 * @returns {Array} Filtered and sorted tasks
 */
export const applyFiltersAndSort = (tasks, filters) => {
  let filtered = filterTasksBySearch(tasks, filters.searchQuery);
  filtered = filterTasksByPriority(filtered, filters.priority);
  return sortTasksByDueDate(filtered);
};
