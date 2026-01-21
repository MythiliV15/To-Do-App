import React from 'react';

function TaskItem({ 
  task, 
  section, 
  onEdit, 
  onDelete, 
  onMoveToPending, 
  onMoveToCompleted,
  showMoveButtons 
}) {
  const handleEdit = () => {
    onEdit({ ...task, section });
  };

  const handleDelete = () => {
    onDelete(section, task.id);
  };

  return (
    <div className="task-item">
      <div className="task-content">
        <div className="task-text">{task.text}</div>
        <div className="task-actions">
          <button onClick={handleEdit} className="btn btn-edit">
            Edit
          </button>
          <button onClick={handleDelete} className="btn btn-delete">
            Delete
          </button>
        </div>
      </div>
      
      <div className="task-date">Added: {task.date}</div>
      
      {showMoveButtons && (
        <div className="task-actions" style={{ marginTop: '10px' }}>
          {section !== 'pending' && (
            <button 
              onClick={() => onMoveToPending && onMoveToPending(task.id)}
              className="btn btn-move"
            >
              Move to Pending
            </button>
          )}
          {section !== 'completed' && (
            <button 
              onClick={() => onMoveToCompleted && onMoveToCompleted(task.id)}
              className="btn btn-move"
            >
              Move to Completed
            </button>
          )}
        </div>
      )}
    </div>
  );
}

export default TaskItem;