import React from 'react';

const EditForm = ({
  editedItem,
  onUpdateTitle,
  onUpdateDescription,
  onUpdateDueDate,
  onSubmit
}) => {
  return (
    <div className="edit_wrapper">
      <input
        placeholder="Updated title"
        value={editedItem.title}
        onChange={(e) => onUpdateTitle(e.target.value)}
      />
      <textarea
        placeholder="Updated description"
        value={editedItem.description}
        onChange={(e) => onUpdateDescription(e.target.value)}
      />
      <input
        type="date"
        value={editedItem.dueDate}
        onChange={(e) => onUpdateDueDate(e.target.value)}
      />
      <button type="button" onClick={onSubmit} className="primaryBtn">
        Update
      </button>
    </div>
  );
};

export default EditForm;