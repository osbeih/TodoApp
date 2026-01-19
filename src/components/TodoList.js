import "./todolist.css";

import { TodosContext } from "../contexts/todosContext";
// import components
import Todo from "./Todo";

import { useContext, useState, useEffect } from "react";

import { v4 as uuidv7 } from "uuid";

//mui import
import Button from "@mui/material/Button";
import ButtonGroup from "@mui/material/ButtonGroup";
import AddIcon from "@mui/icons-material/Add";
import TextField from "@mui/material/TextField";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";

export default function TodoList() {
  const { todos, setTodos } = useContext(TodosContext);
  const [newTodoInputs, setNewTodoInputs] = useState({
    title: "",
    details: "",
  });
  const [openAddDialog, setOpenAddDialog] = useState(false);

  const [displayTodos, setDisplayTodos] = useState("all");

  const comletedTodos = todos.filter((t) => {
    return t.isCompleted;
  });

  const nonComletedTodos = todos.filter((t) => {
    return !t.isCompleted;
  });

  let todosToBeRendeer;

  if (displayTodos == "completed") {
    todosToBeRendeer = comletedTodos;
  } else if (displayTodos == "non_completed") {
    todosToBeRendeer = nonComletedTodos;
  } else {
    todosToBeRendeer = todos;
  }

  const todosList = todosToBeRendeer.map((t) => {
    return <Todo key={t.id} todo={t} />;
  });

  function changeDisplay(e) {
    setDisplayTodos(e.target.value);
  }

  function handleAddTodo() {
    //create object to new Todo
    const newTodo = {
      id: uuidv7(),
      title: newTodoInputs.title,
      details: newTodoInputs.details,
      isCompleted: false,
    };
    const updtedTodos = [...todos, newTodo];
    setTodos(updtedTodos);
    localStorage.setItem("todos", JSON.stringify(updtedTodos));
    setOpenAddDialog(false);
    setNewTodoInputs({ title: "", details: "" });
  }

  //handle open add todo dialog
  function handleClickOpen() {
    setOpenAddDialog(true);
  }

  //handle close add todo dialog
  function handleClose() {
    setOpenAddDialog(false);
  }

  useEffect(() => {
    const storageTodos = JSON.parse(localStorage.getItem("todos"));
    setTodos(storageTodos);
  }, []);

  return (
    <main>
      <div className="main-container">
        <h1>مهامي</h1>
        <Button
          style={{ float: "inline-start" }}
          variant="contained"
          onClick={handleClickOpen}
        >
          <AddIcon style={{ color: "" }} />
        </Button>
        {/*=== Add todo dialog ====*/}
        <Dialog
          style={{ marginBottom: "150px" }}
          open={openAddDialog}
          onClose={handleClose}
        >
          <DialogTitle>اضافة مهمة جديدة</DialogTitle>
          <DialogContent>
            <DialogContentText>قم بادخال تفاصيل المهمة</DialogContentText>
            <div style={{ display: "grid" }}>
              <TextField
                autoFocus
                required
                margin="dense"
                id="title"
                name="title"
                label="العنوان"
                type="text"
                value={newTodoInputs.title}
                onChange={(e) => {
                  setNewTodoInputs({ ...newTodoInputs, title: e.target.value });
                }}
              />
              <TextField
                autoFocus
                required
                margin="dense"
                id="details"
                name="details"
                label="التفاصيل"
                type="text"
                value={newTodoInputs.details}
                onChange={(e) => {
                  setNewTodoInputs({
                    ...newTodoInputs,
                    details: e.target.value,
                  });
                }}
              />
            </div>
          </DialogContent>
          <DialogActions>
            <Button  onClick={handleClose}>
              الغاء
            </Button>
            <Button
              onClick={() => {
                handleAddTodo();
              }}
              disabled={newTodoInputs.title.length == 0}
            >
              اضافة المهمة
            </Button>
          </DialogActions>
        </Dialog>
        {/*----- Add todo dialog ----*/}
        <ToggleButtonGroup
          color="primary"
          exclusive
          aria-label="Platform"
          dir="ltr"
          style={{ marginLeft: "50px" }}
          value={displayTodos}
          onChange={changeDisplay}
        >
          <ToggleButton value="non_completed">غير منجز</ToggleButton>
          <ToggleButton value="completed">منجز</ToggleButton>
          <ToggleButton value="all">الكل</ToggleButton>
        </ToggleButtonGroup>
        <div className="todos-container">{todosList}</div>
      </div>
    </main>
  );
}
