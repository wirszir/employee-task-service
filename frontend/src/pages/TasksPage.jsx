import React, { useEffect, useState } from 'react';
import { apiRequest } from '../api';

export default function TasksPage() {
  const [tasks, setTasks] = useState([]);
  const [stats, setStats] = useState({ total: 0, completed: 0, pending: 0 });
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [error, setError] = useState('');

  async function loadData() {
    try {
      const [tasksData, statsData] = await Promise.all([
        apiRequest('/tasks'),
        apiRequest('/stats'),
      ]);
      setTasks(tasksData);
      setStats(statsData);
    } catch (err) {
      setError(err.message);
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  async function handleAddTask(e) {
    e.preventDefault();
    if (!title.trim()) return;

    try {
      await apiRequest('/tasks', {
        method: 'POST',
        body: JSON.stringify({ title, description }),
      });
      setTitle('');
      setDescription('');
      loadData();
    } catch (err) {
      setError(err.message);
    }
  }

  async function toggleTask(task) {
    try {
      await apiRequest(`/tasks/${task.id}`, {
        method: 'PUT',
        body: JSON.stringify({
          status: task.status === 'done' ? 'pending' : 'done',
        }),
      });
      loadData();
    } catch (err) {
      setError(err.message);
    }
  }

  async function removeTask(id) {
    try {
      await apiRequest(`/tasks/${id}`, {
        method: 'DELETE',
      });
      loadData();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="container">
      <div className="hero card">
        <div>
          <p className="eyebrow">Панель задач</p>
          <h1>Мои задачи</h1>
          <p className="hero-text">
            Управляй личными задачами, отмечай выполненные и следи за прогрессом.
          </p>
        </div>
      </div>

      {error && <p className="error">{error}</p>}

      <div className="stats-grid">
        <div className="card stat-card">
          <span className="stat-label">Всего задач</span>
          <p>{stats.total}</p>
        </div>
        <div className="card stat-card">
          <span className="stat-label">Выполнено</span>
          <p>{stats.completed}</p>
        </div>
        <div className="card stat-card">
          <span className="stat-label">Невыполнено</span>
          <p>{stats.pending}</p>
        </div>
      </div>

      <div className="tasks-layout">
        <form className="card form add-task-card" onSubmit={handleAddTask}>
          <h2>Добавить задачу</h2>
          <input
            type="text"
            placeholder="Название задачи"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <textarea
            placeholder="Описание"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
          <button type="submit">Добавить</button>
        </form>

        <div className="task-list">
          {tasks.length === 0 ? (
            <div className="card empty-state">
              <h3>Задач пока нет</h3>
              <p>Добавь первую задачу через форму слева.</p>
            </div>
          ) : (
            tasks.map((task) => (
              <div className="card task-item" key={task.id}>
                <div className="task-content">
                  <div className="task-top-row">
                    <span
                      className={`status-badge ${
                        task.status === 'done' ? 'done-badge' : 'pending-badge'
                      }`}
                    >
                      {task.status === 'done' ? 'Выполнена' : 'В работе'}
                    </span>
                  </div>

                  <h3 className={task.status === 'done' ? 'done' : ''}>
                    {task.title}
                  </h3>
                  <p>{task.description || 'Без описания'}</p>
                </div>

                <div className="task-actions">
                  <button onClick={() => toggleTask(task)}>
                    {task.status === 'done' ? 'Вернуть' : 'Выполнить'}
                  </button>
                  <button
                    className="danger"
                    onClick={() => removeTask(task.id)}
                  >
                    Удалить
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}