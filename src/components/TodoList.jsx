import React from 'react';
import TodoItem from './TodoItem';
import EditForm from './EditForm';


const TodoList = ({
  todos,
    onEdit,
  onDelete,
  onComplete,
  currentEdit,
  currentEditedItem,
  onUpdate,
  onUpdateTodo
}) => {
  return (
    <div className="todo-list">
      {todos.map((item, index) => {
        if (currentEdit === index) {
          return (
            <EditForm
              key={index}
              editedItem={currentEditedItem}
              onUpdateTitle={(value) => onUpdate('title', value)}
              onUpdateDescription={(value) => onUpdate('description', value)}
              onUpdateDueDate={(value) => onUpdate('dueDate', value)}
              onSubmit={onUpdateTodo}
            />
          );
        }
        return (
          <TodoItem
            key={index}
            item={item}
            index={index}
            onEdit={() => onEdit(index, item)}
            onDelete={onDelete}
            onComplete={onComplete}
          />
        );
      })}
    </div>
  );
};

export default TodoList;