import React from "react";
import { MdDeleteOutline } from "react-icons/md";
import { FaCalendarCheck } from "react-icons/fa";
import { FaEdit } from "react-icons/fa";
import { useState, useEffect } from "react";
import { MdDoneOutline } from "react-icons/md";
import "./App.css";

function Application() {
  const [viewMode, setViewMode] = useState("all");
  // const [isCompleteScreen, setIsCompleteScreen] = useState(false);
  const [allTodos, setallTodos] = useState([]);
  const [newsTitle, setNewTitle] = useState("");
  const [newDescription, setNewDescription] = useState("");
  const [completedTodos, setCompletedTodos] = useState([]);
  const [currentEdit, setCurrentEdit] = useState("");
  const [currentEditedItem, setCurrentEditedItem] = useState(" ");
  const [newDueDate, setNewDueDate] = useState("");


  // const handleDeleteTodo = (index) => {
  //   let reducedTodo = [...allTodos];
  //   reducedTodo.splice(index, 1);;
  //   setallTodos(reducedTodo);
  //   localStorage.setItem("todolist", JSON.stringify(reducedTodo));
  // };


  const handlerAddTodo = () => {
    let newTodoItem = {
      title: newsTitle,
      description: newDescription,
      dueDate: newDueDate,
    };
    let updatedTodoArr = [...allTodos];
    updatedTodoArr.push(newTodoItem);
    setallTodos(updatedTodoArr);
    localStorage.setItem("todolist", JSON.stringify(updatedTodoArr));
  };

  const handleDeleteTodo = (index) => {
    const reducedTodo = allTodos.filter((item, i) => i !== index);
    localStorage.setItem("todolist", JSON.stringify(reducedTodo));
    setallTodos(reducedTodo);
  };

  const handleUpdateDueDate = (value) => {
    setCurrentEditedItem((prev) => ({ ...prev, dueDate: value }));
  };

  const handleComplete = (index) => {
    let now = new Date();
    let dd = now.getDate();
    let mm = now.getMonth() + 1;
    let yyyy = now.getFullYear();
    let h = now.getHours();
    let m = now.getMinutes();
    let s = now.getSeconds();
    let completedOn = dd + '/' + mm + '/' + yyyy + ' ' + h + ':' + m + ':' + s;
    let filteredItem = {
      ...allTodos[index],
      completedOn: completedOn
    };
    let updatedCompletedArr = [...completedTodos];
    updatedCompletedArr.push(filteredItem);
    setCompletedTodos(updatedCompletedArr);
    handleDeleteTodo(index);
    localStorage.setItem("completedTodos", JSON.stringify(updatedCompletedArr));
  }


  const handleDeleteCompletedTodo = (index) => {
    const reducedTodo = completedTodos.filter((item, i) => i !== index);
    localStorage.setItem("completedTodos", JSON.stringify(reducedTodo));
    setCompletedTodos(reducedTodo);

  };

  useEffect(() => {
    let savedTodo = JSON.parse(localStorage.getItem("todolist"));
    let savedCompletedTodos = JSON.parse(localStorage.getItem("completedTodos"));
    if (savedTodo) {
      setallTodos(savedTodo);
    }
    if (savedCompletedTodos) {
      setCompletedTodos(savedCompletedTodos);
    }
  }, []);

  const handleEdit = (ind, item) => {
    setCurrentEdit(ind);
    setCurrentEditedItem(item);
  }

  const handleUpdateTitle = (value) => {
    setCurrentEditedItem((prev) => ({ ...prev, title: value }));
  }

  const handleUpdateDescription = (value) => {
    setCurrentEditedItem((prev) => ({ ...prev, description: value }));
  }



  const handleUpdateTodo = () => {
    let newToDo = [...allTodos];
    newToDo[currentEdit] = currentEditedItem;
    setallTodos(newToDo);
    localStorage.setItem("todolist", JSON.stringify(newToDo));
    setCurrentEdit("");
  }
  return (
    <div className="App">
      <h1>TASK TRACKER </h1>
      <div className="todo-wrapper">
        <div className="todo-input">
          <div className="todo-input-item">
            <label>Title</label>
            <input
              type="text"
              value={newsTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder="Enter your todo title"
            />
          </div>
          <div className="todo-input-item">
            <label>Description</label>
            <input
              type="text"
              value={newDescription}
              onChange={(e) => setNewDescription(e.target.value)}
              placeholder="Enter your todo description"
            />
          </div>
          <div className="todo-input-item">
            <label>Due Date</label>
            <input
              type="date"
              value={newDueDate}
              onChange={(e) => setNewDueDate(e.target.value)}
            />
          </div>
          <div className="todo-input-item">
            <button
              type="button"
              onClick={handlerAddTodo}
              className="primaryBtn"
            >
              Add
            </button>
          </div>
        </div>
        <div className="btn-area">
          <div className="btn-area">
            <button
              className={`secondaryBtn ${viewMode === "all" ? "active" : ""}`}
              onClick={() => setViewMode("all")}
            >
              All Tasks
            </button>
            <button
              className={`secondaryBtn ${viewMode === "todo" ? "active" : ""}`}
              onClick={() => setViewMode("todo")}
            >
              Todo
            </button>
            <button
              className={`secondaryBtn ${viewMode === "completed" ? "active" : ""}`}
              onClick={() => setViewMode("completed")}
            >
              Completed
            </button>
          </div>

        </div>
        <div className="todo-list">
          {viewMode === "all" && (
            <>
              {allTodos.map((item, index) => {
                if (currentEdit === index) {
                  return (
                    <div className="edit_wrapper" key={index}>
                      <input placeholder="Updated title" onChange={(e) => handleUpdateTitle(e.target.value)} value={currentEditedItem.title} rows={4} />
                      <textarea placeholder="Updated description" onChange={(e) => handleUpdateDescription(e.target.value)} value={currentEditedItem.description} />
                      <input
                        type="date"
                        onChange={(e) => handleUpdateDueDate(e.target.value)}
                        value={currentEditedItem.dueDate}
                      />
                      <button
                        type="button"
                        onClick={handleUpdateTodo}
                        className="primaryBtn"
                      >
                        Update
                      </button>
                    </div>
                  );
                }
                else {
                  return (
                    <div className="todo-list-item" key={index}>
                      <div>
                        <h3>{item.title}</h3>
                        <p>{item.description}</p>
                        <p><small>Due Date: {item.dueDate}</small></p>
                      </div>
                      <div>
                        <MdDeleteOutline
                          className="icon"
                          title="Delete"
                          onClick={() => handleDeleteTodo(index)}
                        />
                        <FaCalendarCheck className="check-icon" title="Complete" onClick={() => handleComplete(index)} />
                        <FaEdit className="check-icon-edit" title="Edit" onClick={() => handleEdit(index, item)} />
                      </div>
                    </div>
                  );
                }
              })}
              {completedTodos.map((item, index) => {
                return (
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
                );
              })}
            </>
          )}
          {viewMode === "todo" && allTodos.map((item, index) => {
            if (currentEdit === index) {
              return (
                <div className="edit_wrapper" key={index}>
                  <input placeholder="Updated title" onChange={(e) => handleUpdateTitle(e.target.value)} value={currentEditedItem.title} rows={4} />
                  <textarea placeholder="Updated description" onChange={(e) => handleUpdateDescription(e.target.value)} value={currentEditedItem.description} />
                  <input
                    type="date"
                    onChange={(e) => handleUpdateDueDate(e.target.value)}
                    value={currentEditedItem.dueDate}
                  />
                  <button
                    type="button"
                    onClick={handleUpdateTodo}
                    className="primaryBtn"
                  >
                    Update
                  </button>
                </div>
              );
            }
            else {
              return (
                <div className="todo-list-item" key={index}>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                    <p>Due Date: {item.dueDate}</p>
                  </div>
                  <div>
                    <MdDeleteOutline
                      className="icon"
                      title="Delete"
                      onClick={() => handleDeleteTodo(index)}
                    />
                    <FaCalendarCheck className="check-icon" title="Complete" onClick={() => handleComplete(index)} />
                    <FaEdit className="check-icon-edit" title="Edit" onClick={() => handleEdit(index, item)} />
                  </div>
                </div>
              );
            }
          })}

          {viewMode === "completed" && completedTodos.map((item, index) => {
            return (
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
            );
          })}
        </div>
      </div>
    </div>
  );
}
export default Application;
