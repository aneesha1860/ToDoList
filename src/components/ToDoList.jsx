import React from 'react'
import { useState, useEffect } from 'react'

const ToDoList = () => {
    const [tasks, setTasks] = useState([]);
    const [taskInput, setTaskInput] = useState('');

    useEffect(() => {
        const storedTasks = localStorage.getItem('tasks');
        if (storedTasks) {
            setTasks(JSON.parse(storedTasks));
        }
    }, []);

    useEffect(() => {
        localStorage.setItem('tasks', JSON.stringify(tasks));
    }, [tasks]);

    const addTask = () => {
        if (taskInput.trim() === '') return;
        const newTask = {
            id: Date.now(),
            text: taskInput.trim(),
            isCompleted: false,
        };
        setTasks([...tasks, newTask]);
        setTaskInput('');
    };

    const toggleTask = (id) => {
        setTasks(
            tasks.map((task) =>
                task.id === id ? { ...task, isCompleted: !task.isCompleted } : task
            )
        );
    };

    const deleteTask = (id) => {
        setTasks(tasks.filter((task) => task.id !== id));
    };

  return (
    <div className="app">
        <h1>To-Do List</h1>

        <div className="input-section">
            <input
                type="text"
                placeholder="Enter a new task..."
                value={taskInput}
                onChange={(e) => setTaskInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && addTask()}
            />
            <button className="btn" onClick={addTask}>Add Task</button>
        </div>

        <ul className="task-list">
        {tasks.length === 0 ? (
            <p>No tasks yet! Add one above.</p>
        ) : (
            tasks.map((task) => (
                <li key={task.id} className={task.isCompleted ? 'completed' : ''}>
                    <span onClick={() => toggleTask(task.id)}>{task.text}</span>
                    <button onClick={() => deleteTask(task.id)}>Delete</button>
                </li>
                ))
            )}
        </ul>
    </div>
  );
}

export default ToDoList