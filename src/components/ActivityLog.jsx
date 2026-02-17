import React from 'react';
import { Clock, X } from 'lucide-react';
import { getActivityLog } from '../utils/storage';

const ActivityLog = ({ isOpen, onClose }) => {
  const activities = getActivityLog();

  const formatTimestamp = (timestamp) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins} minute${diffMins > 1 ? 's' : ''} ago`;
    if (diffHours < 24) return `${diffHours} hour${diffHours > 1 ? 's' : ''} ago`;
    if (diffDays < 7) return `${diffDays} day${diffDays > 1 ? 's' : ''} ago`;
    
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric', 
      year: date.getFullYear() !== now.getFullYear() ? 'numeric' : undefined,
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
        onClick={onClose}
      />
      
      {/* Sidebar/Bottom Sheet */}
      <div className={`
        fixed z-50 bg-white shadow-2xl
        lg:right-0 lg:top-0 lg:h-full lg:w-96 lg:translate-x-0
        bottom-0 left-0 right-0 h-[70vh] translate-y-0
        flex flex-col
        ${isOpen ? 'translate-y-0' : 'translate-y-full lg:translate-x-full'}
        transition-transform duration-300 ease-in-out
      `}>
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-gray-200 bg-white">
          <h2 className="text-lg font-semibold text-gray-900">Activity Log</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors p-1 rounded hover:bg-gray-100"
            aria-label="Close activity log"
          >
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-4 bg-gray-50">
          {activities.length === 0 ? (
            <div className="text-center text-gray-500 mt-12">
              <Clock size={48} className="mx-auto mb-4 text-gray-300" />
              <p className="text-sm">No activities yet</p>
            </div>
          ) : (
            <div className="space-y-3">
              {activities.map((activity) => (
                <div
                  key={activity.id}
                  className="border-l-4 border-blue-500 pl-4 py-3 bg-white rounded-r-lg shadow-sm"
                >
                  <p className="text-sm text-gray-900 font-medium">
                    {activity.action}
                    {activity.taskTitle && (
                      <span className="text-gray-600 font-normal">: {activity.taskTitle}</span>
                    )}
                  </p>
                  <p className="text-xs text-gray-500 mt-1.5 flex items-center gap-1.5">
                    <Clock size={11} />
                    {formatTimestamp(activity.timestamp)}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default ActivityLog;
