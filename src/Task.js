import React, { useState, useRef, useEffect } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTrash, faPencil } from '@fortawesome/free-solid-svg-icons';

function Task({ task, removeTask, updateTask }) {
  const [isEditing, setIsEditing] = useState(false);
  const [taskText, setTaskText] = useState(task.text);
  const inputRef = useRef(null);

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus(); // Фокус на input при начале редактирования задачи
    }
  }, [isEditing]);

  // Начало редактирования задачи
  const handleEdit = () => {
    setIsEditing(true);
  };

  // Сохранение изменений задачи
  const handleSave = () => {
    setIsEditing(false);
    if (taskText.trim() === '') {
      setTaskText('Без названия');
    }
    updateTask(taskText);
  };

  // Обработка события перетаскивания задачи
  const handleDragStart = (e) => {
    e.dataTransfer.setData('taskId', task.id);
    e.dataTransfer.setData('fromColumnId', e.target.closest('.column').dataset.id);
  };

  return (
    <div className="task" draggable onDragStart={handleDragStart} > {isEditing ? ( <input ref={inputRef} type="text" value={taskText} onChange={(e) => setTaskText(e.target.value)} onBlur={handleSave} onKeyPress={(e) => { if (e.key === 'Enter') { handleSave(); } }} className="task-input" /> ) : ( <span className="task-text">{taskText}</span> )} <div className="task-actions"> <button onClick={handleEdit} className="edit-task-btn"> <FontAwesomeIcon icon={faPencil} /> </button> <button onClick={removeTask} className="remove-task-btn"> <FontAwesomeIcon icon={faTrash} /> </button> </div> </div>
  );
}

export default Task;