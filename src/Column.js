import React, { useState, useRef, useEffect } from 'react';
import Task from './Task';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTrash, faPencil } from '@fortawesome/free-solid-svg-icons';

function Column({ column, removeColumn, addTask, removeTask, updateTask, startEditingTask, moveTask }) {
  const [isEditingName, setIsEditingName] = useState(false);
  const [columnName, setColumnName] = useState(column.name);
  const inputRef = useRef(null);

  useEffect(() => {
    if (isEditingName && inputRef.current) {
      inputRef.current.focus(); // Фокус на input при начале редактирования имени колонки
    }
  }, [isEditingName]);

  useEffect(() => {
    setColumnName(column.name); // Обновление локального состояния при изменении имени колонки
  }, [column.name]);

  // Обработка события переноса задачи в колонку
  const handleDrop = (e) => {
    e.preventDefault();
    const taskId = e.dataTransfer.getData('taskId');
    const fromColumnId = parseInt(e.dataTransfer.getData('fromColumnId'), 10);

    if (fromColumnId && taskId) {
      moveTask(fromColumnId, column.id, parseInt(taskId, 10));
    }
  };

  // Завершение редактирования имени колонки и обновление его
  const handleNameChange = () => {
    setIsEditingName(false);
    if (columnName.trim() === '') {
      setColumnName('Без названия');
    } else {
      updateColumnName(column.id, columnName);
    }
  };

  // Начало редактирования имени колонки
  const startEditingColumnName = () => {
    setIsEditingName(true);
  };

  // Обновление имени колонки в родительском компоненте
  const updateColumnName = (columnId, newName) => {
    setColumnName(newName);
    // Можно добавить метод в App.js для обновления названия колонки
  };

  return (
    <div className="column" data-id={column.id} onDragOver={(e) => e.preventDefault()} onDrop={handleDrop}> <div className="column-header"> {isEditingName ? ( <input ref={inputRef} type="text" value={columnName} onChange={(e) => setColumnName(e.target.value)} onBlur={handleNameChange} onKeyPress={(e) => { if (e.key === 'Enter') { handleNameChange(); } }} className="column-name-input" /> ) : ( <h3 className="column-name">{columnName}</h3> )} <div className="column-actions"> <button onClick={startEditingColumnName} className="edit-column-btn"> <FontAwesomeIcon icon={faPencil} /> </button> <button onClick={() => removeColumn(column.id)} className="remove-column-btn"> <FontAwesomeIcon icon={faTrash} /> </button> </div> </div> {column.tasks.map(task => ( <Task key={task.id} task={task} removeTask={() => removeTask(column.id, task.id)} updateTask={(newText) => updateTask(column.id, task.id, newText)} startEditingTask={() => startEditingTask(column.id, task.id)} /> ))} <button className="add-task-btn" onClick={() => addTask(column.id)}>Добавить задачу</button> </div>
  );
}

export default Column;