import { describe, it, expect } from 'vitest';
import {
  filterTasksBySearch,
  filterTasksByPriority,
  sortTasksByDueDate,
} from './taskUtils';

describe('Task Utils', () => {
  const mockTasks = [
    {
      id: '1',
      title: 'Complete project',
      priority: 'High',
      dueDate: '2024-12-31',
      status: 'todo',
    },
    {
      id: '2',
      title: 'Review code',
      priority: 'Med',
      dueDate: '2024-12-25',
      status: 'doing',
    },
    {
      id: '3',
      title: 'Write tests',
      priority: 'Low',
      dueDate: null,
      status: 'todo',
    },
    {
      id: '4',
      title: 'Fix bugs',
      priority: 'High',
      dueDate: '2024-12-20',
      status: 'done',
    },
  ];

  describe('filterTasksBySearch', () => {
    it('should return all tasks when search query is empty', () => {
      const result = filterTasksBySearch(mockTasks, '');
      expect(result).toHaveLength(4);
    });

    it('should filter tasks by title (case-insensitive)', () => {
      const result = filterTasksBySearch(mockTasks, 'project');
      expect(result).toHaveLength(1);
      expect(result[0].title).toBe('Complete project');
    });

    it('should return empty array when no tasks match', () => {
      const result = filterTasksBySearch(mockTasks, 'nonexistent');
      expect(result).toHaveLength(0);
    });
  });

  describe('filterTasksByPriority', () => {
    it('should return all tasks when priority is "All"', () => {
      const result = filterTasksByPriority(mockTasks, 'All');
      expect(result).toHaveLength(4);
    });

    it('should filter tasks by High priority', () => {
      const result = filterTasksByPriority(mockTasks, 'High');
      expect(result).toHaveLength(2);
      expect(result.every(task => task.priority === 'High')).toBe(true);
    });

    it('should filter tasks by Med priority', () => {
      const result = filterTasksByPriority(mockTasks, 'Med');
      expect(result).toHaveLength(1);
      expect(result[0].priority).toBe('Med');
    });
  });

  describe('sortTasksByDueDate', () => {
    it('should sort tasks by due date (earliest first)', () => {
      const result = sortTasksByDueDate(mockTasks);
      expect(result[0].dueDate).toBe('2024-12-20');
      expect(result[1].dueDate).toBe('2024-12-25');
      expect(result[2].dueDate).toBe('2024-12-31');
    });

    it('should place tasks without due dates at the bottom', () => {
      const result = sortTasksByDueDate(mockTasks);
      const lastTask = result[result.length - 1];
      expect(lastTask.dueDate).toBeNull();
    });

    it('should handle multiple tasks without due dates', () => {
      const tasksWithMultipleNullDates = [
        { id: '1', title: 'Task 1', dueDate: '2024-12-31' },
        { id: '2', title: 'Task 2', dueDate: null },
        { id: '3', title: 'Task 3', dueDate: null },
        { id: '4', title: 'Task 4', dueDate: '2024-12-20' },
      ];
      const result = sortTasksByDueDate(tasksWithMultipleNullDates);
      expect(result[0].dueDate).toBe('2024-12-20');
      expect(result[1].dueDate).toBe('2024-12-31');
      expect(result[2].dueDate).toBeNull();
      expect(result[3].dueDate).toBeNull();
    });
  });
});
