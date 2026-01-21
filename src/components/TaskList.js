import React from 'react';
import TaskItem from './TaskItem';

function TaskList({ 
  title, 
  tasks, 
  section, 
  onEdit, 
  onDelete, 
  onMoveToPending, 
  onMoveToCompleted,
  showMoveButtons 
}) {
  return (
    <div className={`task-section ${section}-section`}>
      <h2>{title} ({tasks.length})</h2>
      
      {tasks.length === 0 ? (
        <p className="empty-message">No tasks in this section</p>
      ) : (
        <div className="tasks-list">
          {tasks.map(task => (
            <TaskItem
              key={task.id}
              task={task}
              section={section}
              onEdit={onEdit}
              onDelete={onDelete}
              onMoveToPending={onMoveToPending}
              onMoveToCompleted={onMoveToCompleted}
              showMoveButtons={showMoveButtons}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default TaskList;