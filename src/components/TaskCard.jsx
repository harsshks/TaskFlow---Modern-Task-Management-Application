import React from 'react';
import { Draggable } from '@hello-pangea/dnd';
import { Calendar, Tag, AlertCircle } from 'lucide-react';
import Card from './Card';

const TaskCard = ({ task, index }) => {
  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'High':
        return 'bg-gradient-to-r from-red-500 to-red-600 text-white border-0';
      case 'Med':
        return 'bg-gradient-to-r from-amber-500 to-amber-600 text-white border-0';
      case 'Low':
        return 'bg-gradient-to-r from-emerald-500 to-emerald-600 text-white border-0';
      default:
        return 'bg-gray-100 text-gray-700 border border-gray-200';
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return null;
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  const isOverdue = (dateString) => {
    if (!dateString) return false;
    return new Date(dateString) < new Date() && new Date(dateString).toDateString() !== new Date().toDateString();
  };

  return (
    <Draggable draggableId={task.id} index={index}>
      {(provided, snapshot) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          className={`mb-3 transition-all ${snapshot.isDragging ? 'opacity-90 rotate-2 scale-105' : ''}`}
        >
          <Card className="hover:shadow-xl transition-all duration-300 cursor-move border-l-4 border-l-purple-500 hover:-translate-y-1 bg-white/90 backdrop-blur-sm">
            <div className="space-y-3">
              <div className="flex items-start justify-between gap-2">
                <h3 className="font-semibold text-gray-900 text-base flex-1 leading-tight">{task.title}</h3>
                <span
                  className={`px-2.5 py-1 text-xs font-semibold rounded-md ${getPriorityColor(
                    task.priority
                  )} whitespace-nowrap shadow-sm`}
                >
                  {task.priority}
                </span>
              </div>

              {task.description && (
                <p className="text-sm text-gray-600 line-clamp-2 leading-relaxed">{task.description}</p>
              )}

              {task.tags && task.tags.length > 0 && (
                <div className="flex flex-wrap items-center gap-1.5">
                  <Tag size={12} className="text-gray-400" />
                  {task.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="bg-gray-100 text-gray-700 px-2 py-0.5 rounded text-xs font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}

              {task.dueDate && (
                <div className="flex items-center gap-2 text-xs">
                  <Calendar size={13} className={isOverdue(task.dueDate) ? 'text-red-500' : 'text-gray-400'} />
                  <span className={isOverdue(task.dueDate) ? 'text-red-600 font-semibold' : 'text-gray-600'}>
                    {formatDate(task.dueDate)}
                    {isOverdue(task.dueDate) && (
                      <AlertCircle size={11} className="inline ml-1" />
                    )}
                  </span>
                </div>
              )}

              <div className="text-xs text-gray-400 pt-2 border-t border-gray-100">
                Created {formatDate(task.createdAt)}
              </div>
            </div>
          </Card>
        </div>
      )}
    </Draggable>
  );
};

export default TaskCard;
