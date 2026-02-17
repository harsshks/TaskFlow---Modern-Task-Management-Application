import React, { useState, useEffect } from 'react';
import { DragDropContext, Droppable } from '@hello-pangea/dnd';
import { useNavigate } from 'react-router-dom';
import {
  Plus, Search, Filter, LogOut, Trash2, Activity
} from 'lucide-react';
import TaskCard from './TaskCard';
import TaskForm from './TaskForm';
import ActivityLog from './ActivityLog';
import Button from './Button';
import {
  getTasks,
  saveTasks,
  addActivityLog,
  clearAllData,
  setLoggedIn,
  getActivityLog,
  clearCurrentUser
} from '../utils/storage';
import Header from './Header';
import Footer from './Footer';
import { applyFiltersAndSort } from '../utils/taskUtils';

const COLUMNS = [
  { id: 'todo', title: 'Todo' },
  { id: 'doing', title: 'Doing' },
  { id: 'done', title: 'Done' },
];

const TaskBoard = () => {
  const navigate = useNavigate();
  const [tasks, setTasks] = useState([]);
  const [filteredTasks, setFilteredTasks] = useState([]);
  const [isTaskFormOpen, setIsTaskFormOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [isActivityLogOpen, setIsActivityLogOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [priorityFilter, setPriorityFilter] = useState('All');

  useEffect(() => {
    // Load tasks from localStorage
    const loadedTasks = getTasks();
    setTasks(loadedTasks);
    applyFilters(loadedTasks);
  }, []);

  useEffect(() => {
    applyFilters(tasks);
  }, [searchQuery, priorityFilter, tasks]);

  const applyFilters = (tasksToFilter) => {
    const filtered = applyFiltersAndSort(tasksToFilter, {
      searchQuery,
      priority: priorityFilter,
    });
    setFilteredTasks(filtered);
  };

  const handleDragEnd = (result) => {
    const { destination, source, draggableId } = result;

    if (!destination) return;
    if (
      destination.droppableId === source.droppableId &&
      destination.index === source.index
    ) {
      return;
    }

    const task = tasks.find((t) => t.id === draggableId);
    if (!task) return;

    const newStatus = destination.droppableId;
    const updatedTasks = tasks.map((t) =>
      t.id === draggableId ? { ...t, status: newStatus } : t
    );

    setTasks(updatedTasks);
    saveTasks(updatedTasks);
    addActivityLog('Task moved', task.title);
  };

  const handleCreateTask = () => {
    setEditingTask(null);
    setIsTaskFormOpen(true);
  };

  const handleEditTask = (task) => {
    // Find the task in the original tasks array to ensure we have complete data
    const originalTask = tasks.find((t) => t.id === task.id) || task;
    setEditingTask(originalTask);
    setIsTaskFormOpen(true);
  };

  const handleSaveTask = (taskData) => {
    if (editingTask) {
      // Update existing task
      const updatedTasks = tasks.map((t) =>
        t.id === editingTask.id
          ? { ...t, ...taskData }
          : t
      );
      setTasks(updatedTasks);
      saveTasks(updatedTasks);
      addActivityLog('Task edited', taskData.title);
    } else {
      // Create new task
      const newTask = {
        id: `task-${Date.now()}`,
        ...taskData,
        status: 'todo',
        createdAt: new Date().toISOString(),
      };
      const updatedTasks = [...tasks, newTask];
      setTasks(updatedTasks);
      saveTasks(updatedTasks);
      addActivityLog('Task created', taskData.title);
    }
  };

  const handleDeleteTask = (taskId) => {
    const task = tasks.find((t) => t.id === taskId);
    if (task && window.confirm(`Are you sure you want to delete "${task.title}"?`)) {
      const updatedTasks = tasks.filter((t) => t.id !== taskId);
      setTasks(updatedTasks);
      saveTasks(updatedTasks);
      addActivityLog('Task deleted', task.title);
    }
  };

  const handleResetBoard = () => {
    if (window.confirm('Are you sure you want to reset the board? This will delete all tasks and activity logs.')) {
      clearAllData();
      setTasks([]);
      setFilteredTasks([]);
      setSearchQuery('');
      setPriorityFilter('All');
    }
  };

  const handleLogout = () => {
    setLoggedIn(false);
    clearCurrentUser();
    navigate('/login');
  };

  const getTasksByStatus = (status) => {
    return filteredTasks.filter((task) => task.status === status);
  };

  const getActivityCount = () => {
    return getActivityLog().length;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 flex flex-col">
      <Header />

      {/* Main Content */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
        {/* Controls Bar */}
        <div className="mb-6 bg-white/90 backdrop-blur-md rounded-xl shadow-lg border border-gray-200 p-5 fade-in">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3 flex-1">
              {/* Search */}
              <div className="relative flex-1 min-w-[200px]">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                <input
                  type="text"
                  placeholder="Search tasks..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none transition-all duration-300 bg-white text-sm hover:border-purple-300"
                />
              </div>

              {/* Priority Filter */}
              <div className="relative">
                <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
                <select
                  value={priorityFilter}
                  onChange={(e) => setPriorityFilter(e.target.value)}
                  className="pl-9 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none appearance-none bg-white text-sm transition-all duration-300 hover:border-purple-300"
                >
                  <option value="All">All Priorities</option>
                  <option value="High">High</option>
                  <option value="Med">Med</option>
                  <option value="Low">Low</option>
                </select>
              </div>

              {/* Activity Log Button */}
              <Button
                variant="secondary"
                onClick={() => setIsActivityLogOpen(true)}
                className="relative"
              >
                <Activity size={18} className="mr-2" />
                Activity
                {getActivityCount() > 0 && (
                  <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    {getActivityCount()}
                  </span>
                )}
              </Button>

              {/* Reset Board */}
              <Button variant="danger" onClick={handleResetBoard}>
                <Trash2 size={18} className="mr-2" />
                Reset
              </Button>


            </div>
          </div>
        </div>

        {/* Task Board */}
        <DragDropContext onDragEnd={handleDragEnd}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {COLUMNS.map((column) => {
              const columnTasks = getTasksByStatus(column.id);

              return (
                <div key={column.id} className="flex flex-col slide-in-left" style={{ animationDelay: `${COLUMNS.indexOf(column) * 0.1}s` }}>
                  <div className="bg-gradient-primary rounded-xl shadow-lg p-4 mb-4">
                    <div className="flex items-center justify-between">
                      <h2 className="text-lg font-semibold text-white">
                        {column.title}
                      </h2>
                      <span className="bg-white/20 backdrop-blur-sm text-white text-sm font-medium px-3 py-1.5 rounded-full border border-white/30">
                        {columnTasks.length}
                      </span>
                    </div>
                  </div>

                  <Droppable droppableId={column.id}>
                    {(provided, snapshot) => (
                      <div
                        ref={provided.innerRef}
                        {...provided.droppableProps}
                        className={`flex-1 min-h-[300px] p-3 rounded-xl transition-all duration-300 border-2 ${snapshot.isDraggingOver
                            ? 'bg-purple-50 border-purple-400 border-dashed shadow-lg scale-[1.02]'
                            : 'bg-white/50 backdrop-blur-sm border-gray-200'
                          }`}
                      >
                        {columnTasks.length === 0 ? (
                          <div className="text-center text-gray-400 py-12">
                            <div className="text-4xl mb-2">📋</div>
                            <p className="text-sm font-medium">No tasks yet</p>
                            <p className="text-xs mt-1">Drag tasks here or create a new one</p>
                          </div>
                        ) : (
                          columnTasks.map((task, index) => {
                            // Find original task for edit/delete operations
                            const originalTask = tasks.find((t) => t.id === task.id) || task;
                            return (
                              <div key={task.id} className="mb-3">
                                <div
                                  onDoubleClick={() => handleEditTask(originalTask)}
                                  className="cursor-pointer"
                                >
                                  <TaskCard task={task} index={index} />
                                </div>
                                <div className="flex gap-2 mt-2 ml-2">
                                  <button
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      handleEditTask(originalTask);
                                    }}
                                    className="text-blue-500 hover:text-blue-700 text-sm"
                                  >
                                    Edit
                                  </button>
                                  <button
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      handleDeleteTask(task.id);
                                    }}
                                    className="text-red-500 hover:text-red-700 text-sm"
                                  >
                                    Delete
                                  </button>
                                </div>
                              </div>
                            );
                          })
                        )}
                        {provided.placeholder}
                      </div>
                    )}
                  </Droppable>
                </div>
              );
            })}
          </div>
        </DragDropContext>

        {/* Create Task Button */}
        <div className="fixed bottom-24 right-6 z-10">
          <Button
            variant="primary"
            onClick={handleCreateTask}
            className="rounded-full w-16 h-16 shadow-2xl hover:shadow-2xl transition-all flex items-center justify-center hover:scale-110 pulse"
            aria-label="Create new task"
          >
            <Plus size={28} strokeWidth={2.5} />
          </Button>
        </div>
      </main>

      {/* Task Form Modal */}
      <TaskForm
        isOpen={isTaskFormOpen}
        onClose={() => {
          setIsTaskFormOpen(false);
          setEditingTask(null);
        }}
        task={editingTask}
        onSave={handleSaveTask}
      />

      {/* Activity Log */}
      <ActivityLog
        isOpen={isActivityLogOpen}
        onClose={() => setIsActivityLogOpen(false)}
      />

      <Footer />
    </div>
  );
};

export default TaskBoard;
