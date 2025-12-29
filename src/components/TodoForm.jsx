import React from 'react';

const TodoForm = ({
  title,
  description,
  dueDate,
  onTitleChange,
  onDescriptionChange,
  onDueDateChange,
  onSubmit
}) => {
  return (
    <div className="todo-input">
      <div className="todo-input-item">
        <label>Title</label>
        <input
          type="text"
          value={title}
          onChange={onTitleChange}
          placeholder="Enter your todo title"
        />
      </div>
      <div className="todo-input-item">
        <label>Description</label>
        <input
          type="text"
          value={description}
          onChange={onDescriptionChange}
          placeholder="Enter your todo description"
        />
      </div>
      <div className="todo-input-item">
        <label>Due Date</label>
        <input
          type="date"
          value={dueDate}
          onChange={onDueDateChange}
        />
      </div>
      <div className="todo-input-item">
        <button type="button" onClick={onSubmit} className="primaryBtn">
          Add
        </button>
      </div>
    </div>
  );
};

export default TodoForm;