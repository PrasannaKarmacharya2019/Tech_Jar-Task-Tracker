import React from 'react';
import { MdDeleteOutline } from 'react-icons/md';
import { FaCalendarCheck, FaEdit } from 'react-icons/fa';

const TodoItem = ({ item, index, onEdit, onDelete, onComplete }) => {
  return (
    <div className="todo-list-item">
      <div>
        <h3>{item.title}</h3>
        <p>{item.description}</p>
        <p><small>Due Date: {item.dueDate}</small></p>
      </div>
      <div>
        <MdDeleteOutline
          className="icon"
          title="Delete"
          onClick={() => onDelete(index)}
        />
        <FaCalendarCheck className="check-icon" title="Complete" onClick={() => onComplete(index)} />
        <FaEdit className="check-icon-edit" title="Edit" onClick={() => onEdit()} />
      </div>
    </div>
  );
};

export default TodoItem;