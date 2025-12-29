import React, { useState, useEffect } from 'react';
import TodoForm from './components/TodoForm';
import ViewModeButtons from './components/ViewModeButtons';
import TodoList from './components/TodoList';
import { MdDeleteOutline } from "react-icons/md";
import { MdDoneOutline } from 'react-icons/md';
import './App.css';

function Application() {
  const [viewMode, setViewMode] = useState("all");
  const [allTodos, setAllTodos] = useState([]);
  const [newsTitle, setNewTitle] = useState("");
  const [newDescription, setNewDescription] = useState("");
  const [newDueDate, setNewDueDate] = useState("");
  const [completedTodos, setCompletedTodos] = useState([]);
  const [currentEdit, setCurrentEdit] = useState("");
  const [currentEditedItem, setCurrentEditedItem] = useState({});

  const handlerAddTodo = () => {
    let newTodoItem = {
      title: newsTitle,
      description: newDescription,
      dueDate: newDueDate,
    };
    let updatedTodoArr = [...allTodos];
    updatedTodoArr.push(newTodoItem);
    setAllTodos(updatedTodoArr);
    localStorage.setItem("todolist", JSON.stringify(updatedTodoArr));
  };

  const handleDeleteTodo = (index) => {
    const reducedTodo = allTodos.filter((item, i) => i !== index);
    localStorage.setItem("todolist", JSON.stringify(reducedTodo));
    setAllTodos(reducedTodo);
  };

  const handleComplete = (index) => {
    let now = new Date();
    let completedOn = now.toLocaleString();
    let filteredItem = {
      ...allTodos[index],
      completedOn: completedOn
    };
    let updatedCompletedArr = [...completedTodos];
    updatedCompletedArr.push(filteredItem);
    setCompletedTodos(updatedCompletedArr);
    handleDeleteTodo(index);
    localStorage.setItem("completedTodos", JSON.stringify(updatedCompletedArr));
  };

  const handleDeleteCompletedTodo = (index) => {
    const reducedTodo = completedTodos.filter((item, i) => i !== index);
    localStorage.setItem("completedTodos", JSON.stringify(reducedTodo));
    setCompletedTodos(reducedTodo);
  };

  useEffect(() => {
    let savedTodo = JSON.parse(localStorage.getItem("todolist"));
    let savedCompletedTodos = JSON.parse(localStorage.getItem("completedTodos"));
    if (savedTodo) {
      setAllTodos(savedTodo);
    }
    if (savedCompletedTodos) {
      setCompletedTodos(savedCompletedTodos);
    }
  }, []);

  const handleEdit = (ind, item) => {
    setCurrentEdit(ind);
    setCurrentEditedItem(item);
  };

  const handleUpdate = (field, value) => {
    setCurrentEditedItem((prev) => ({ ...prev, [field]: value }));
  };

  const handleUpdateTodo = () => {
    let newToDo = [...allTodos];
    newToDo[currentEdit] = currentEditedItem;
    setAllTodos(newToDo);
    localStorage.setItem("todolist", JSON.stringify(newToDo));
    setCurrentEdit("");
  };

  return (
    <div className="App">
      <h1>TASK TRACKER </h1>
      <div className="todo-wrapper">
        <TodoForm
          title={newsTitle}
          description={newDescription}
          dueDate={newDueDate}
          onTitleChange={(e) => setNewTitle(e.target.value)}
          onDescriptionChange={(e) => setNewDescription(e.target.value)}
          onDueDateChange={(e) => setNewDueDate(e.target.value)}
          onSubmit={handlerAddTodo}
        />
        <ViewModeButtons viewMode={viewMode} onViewModeChange={setViewMode} />
        
        {viewMode === "all" && (
          <>
            <TodoList
              todos={allTodos}
              viewMode={viewMode}
              onEdit={handleEdit}
              onDelete={handleDeleteTodo}
              onComplete={handleComplete}
              currentEdit={currentEdit}
              currentEditedItem={currentEditedItem}
               onUpdate={handleUpdate}
              onUpdateTodo={handleUpdateTodo}
            />
            {completedTodos.map((item, index) => (
              <div className="todo-list-item" key={index}>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <p><small>Due: {item.dueDate}</small></p>
                  <p><small> <MdDoneOutline /> Comleted on: {item.completedOn}</small></p>
                </div>
                   <h4><MdDoneOutline /> Completed Task</h4>
                <div>
                  <MdDeleteOutline
                    className="icon"
                    title="Delete"
                    onClick={() => handleDeleteCompletedTodo(index)}
                  />
                </div>
              </div>
            ))}
          </>
        )}

        {viewMode === "todo" && (
          <TodoList
           todos={allTodos}
            viewMode={viewMode}
            onEdit={handleEdit}
            onDelete={handleDeleteTodo}
            onComplete={handleComplete}
            currentEdit={currentEdit}
            currentEditedItem={currentEditedItem}
            onUpdate={handleUpdate}
            onUpdateTodo={handleUpdateTodo}
          />
        )}

        {viewMode === "completed" && (
          completedTodos.map((item, index) => (
            <div className="todo-list-item" key={index}>
              <div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <p><small>Due: {item.dueDate}</small></p>
                <p><small> <MdDoneOutline /> Comleted on: {item.completedOn}</small></p>
              </div>
              <div>
                <MdDeleteOutline
                  className="icon"
                  title="Delete"
                  onClick={() => handleDeleteCompletedTodo(index)}
                />
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Application;