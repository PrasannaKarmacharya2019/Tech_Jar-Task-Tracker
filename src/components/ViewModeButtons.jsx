import React from 'react';

const ViewModeButtons = ({ viewMode, onViewModeChange }) => {
  return (
    <div className="btn-area">
      <button
        className={`secondaryBtn ${viewMode === "all" ? "active" : ""}`}
        onClick={() => onViewModeChange("all")}
      >
        All Tasks
      </button>
      <button
        className={`secondaryBtn ${viewMode === "todo" ? "active" : ""}`}
        onClick={() => onViewModeChange("todo")}
      >
        Todo
      </button>
      <button
        className={`secondaryBtn ${viewMode === "completed" ? "active" : ""}`}
        onClick={() => onViewModeChange("completed")}
      >
        Completed
      </button>
    </div>
  );
};

export default ViewModeButtons;