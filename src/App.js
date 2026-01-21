import React, { useState } from 'react';
import './App.css';
import TaskInput from './components/TaskInput';
import TaskList from './components/TaskList';

function App() {
  // Initial tasks data structure
  const initialTasks = {
    completed: [
      { id: 1, text: 'Learn React basics', date: '2024-01-10' },
      { id: 2, text: 'Setup development environment', date: '2024-01-09' }
    ],
    pending: [
      { id: 3, text: 'Build Todo App', date: '2024-01-11' },
      { id: 4, text: 'Test application', date: '2024-01-12' }
    ],
    newlyadded: []
  };

  const [tasks, setTasks] = useState(initialTasks);
  const [editingTask, setEditingTask] = useState(null);

  // Add new task
  const addTask = (taskText) => {
    if (!taskText.trim()) return;
    
    const newTask = {
      id: Date.now(),
      text: taskText,
      date: new Date().toISOString().split('T')[0]
    };

    setTasks(prev => ({
      ...prev,
      newlyadded: [...prev.newlyadded, newTask]
    }));
  };

  // Update task
  const updateTask = (section, taskId, updatedText) => {
    setTasks(prev => ({
      ...prev,
      [section]: prev[section].map(task =>
        task.id === taskId ? { ...task, text: updatedText } : task
      )
    }));
    setEditingTask(null);
  };

  // Delete task
  const deleteTask = (section, taskId) => {
    setTasks(prev => ({
      ...prev,
      [section]: prev[section].filter(task => task.id !== taskId)
    }));
    setEditingTask(null);
  };

  // Move task between sections
  const moveTask = (fromSection, toSection, taskId) => {
    const taskToMove = tasks[fromSection].find(task => task.id === taskId);
    
    if (!taskToMove) return;

    setTasks(prev => ({
      ...prev,
      [fromSection]: prev[fromSection].filter(task => task.id !== taskId),
      [toSection]: [...prev[toSection], taskToMove]
    }));
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>📝 Todo List Manager</h1>
      </header>

      <main className="app-main">
        <TaskInput onAddTask={addTask} />
        
        <div className="tasks-container">
          <TaskList
            title="Newly Added Tasks"
            tasks={tasks.newlyadded}
            section="newlyadded"
            onEdit={setEditingTask}
            onDelete={deleteTask}
            onMoveToPending={(taskId) => moveTask('newlyadded', 'pending', taskId)}
            onMoveToCompleted={(taskId) => moveTask('newlyadded', 'completed', taskId)}
            showMoveButtons={true}
          />
          
          <TaskList
            title="Pending Tasks"
            tasks={tasks.pending}
            section="pending"
            onEdit={setEditingTask}
            onDelete={deleteTask}
            onMoveToCompleted={(taskId) => moveTask('pending', 'completed', taskId)}
            showMoveButtons={true}
          />
          
          <TaskList
            title="Completed Tasks"
            tasks={tasks.completed}
            section="completed"
            onEdit={setEditingTask}
            onDelete={deleteTask}
            onMoveToPending={(taskId) => moveTask('completed', 'pending', taskId)}
            showMoveButtons={true}
          />
        </div>

        {/* Edit Modal */}
        {editingTask && (
          <div className="modal-overlay">
            <div className="modal">
              <h3>Edit Task</h3>
              <textarea
                value={editingTask.text}
                onChange={(e) => setEditingTask({...editingTask, text: e.target.value})}
                rows="3"
              />
              <div className="modal-actions">
                <button 
                  onClick={() => updateTask(editingTask.section, editingTask.id, editingTask.text)}
                  className="btn btn-save"
                >
                  Save
                </button>
                <button 
                  onClick={() => deleteTask(editingTask.section, editingTask.id)}
                  className="btn btn-delete"
                >
                  Delete
                </button>
                <button 
                  onClick={() => setEditingTask(null)}
                  className="btn btn-cancel"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;