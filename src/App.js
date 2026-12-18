import React, { useState, useEffect } from 'react';
import Column from './Column';
import './App.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPlus } from '@fortawesome/free-solid-svg-icons';

function App() {
  // Функция для загрузки данных из localStorage или начальные данные
  const loadColumns = () => {
    const savedColumns = localStorage.getItem('columns');
    return savedColumns ? JSON.parse(savedColumns) : [
      { id: 1, name: 'Нужно сделать все на отлично', tasks: [] },
      { id: 2, name: 'Делается все как надо', tasks: [] },
      { id: 3, name: 'Готово самым лучшим образом', tasks: [] },
    ];
  };

  // Состояние для хранения колонок, инициализируется данными из loadColumns
  const [columns, setColumns] = useState(loadColumns);

  // useEffect для сохранения колонок в localStorage при их изменении
  useEffect(() => {
    localStorage.setItem('columns', JSON.stringify(columns));
  }, [columns]);

  // Функция для добавления новой колонки
  const addColumn = () => {
    const newColumnId = Date.now(); // Уникальный идентификатор для новой колонки
    setColumns([...columns, { id: newColumnId, name: 'Новая колонка', tasks: [] }]);
  };

  // Функция для удаления колонки по её идентификатору
  const removeColumn = (id) => {
    setColumns(columns.filter(column => column.id !== id));
  };

  // Функция для добавления новой задачи в колонку
  const addTask = (columnId) => {
    setColumns(columns.map(column =>
      column.id === columnId
        ? { ...column, tasks: [...column.tasks, { id: Date.now(), text: 'Без названия', isEditing: false }] }
        : column
    ));
  };

  // Функция для обновления текста задачи
  const updateTask = (columnId, taskId, newText) => {
    setColumns(columns.map(column =>
      column.id === columnId
        ? {
          ...column,
          tasks: column.tasks.map(task =>
            task.id === taskId ? { ...task, text: newText, isEditing: false } : task
          )
        }
        : column
    ));
  };

  // Функция для удаления задачи из колонки
  const removeTask = (columnId, taskId) => {
    setColumns(columns.map(column =>
      column.id === columnId
        ? { ...column, tasks: column.tasks.filter(task => task.id !== taskId) }
        : column
    ));
  };

  // Функция для начала редактирования задачи
  const startEditingTask = (columnId, taskId) => {
    setColumns(columns.map(column =>
      column.id === columnId
        ? {
          ...column,
          tasks: column.tasks.map(task =>
            task.id === taskId ? { ...task, isEditing: true } : task
          )
        }
        : column
    ));
  };

  // Функция для перемещения задачи между колонками
  const moveTask = (fromColumnId, toColumnId, taskId) => {
    if (fromColumnId === toColumnId) return; // Нельзя перемещать задачу в ту же колонку

    const fromColumn = columns.find(column => column.id === fromColumnId);
    const toColumn = columns.find(column => column.id === toColumnId);

    if (!fromColumn || !toColumn) return;

    const taskToMove = fromColumn.tasks.find(task => task.id === taskId);

    setColumns(columns.map(column => {
      if (column.id === fromColumnId) {
        return { ...column, tasks: column.tasks.filter(task => task.id !== taskId) };
      }
      if (column.id === toColumnId) {
        return { ...column, tasks: [...column.tasks, taskToMove] };
      }
      return column;
    }));
  };

  return (
    <div className="app-container"> <div className="columns-container"> {columns.map(column => ( <Column key={column.id} column={column} removeColumn={removeColumn} addTask={addTask} removeTask={removeTask} updateTask={updateTask} startEditingTask={startEditingTask} moveTask={moveTask} /> ))} <button className="add-column-btn" onClick={addColumn}> <FontAwesomeIcon icon={faPlus} /> </button> </div> </div>
  );
}

export default App;
