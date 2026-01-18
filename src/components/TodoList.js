import "./todolist.css";

import { TodosContext } from "../contexts/todosContext";
// import components
import Todo from "./Todo";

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
import { useContext, useState } from "react";

export default function TodoList() {
  const {todos, setTodos} = useContext(TodosContext);
  const [newTodoInputs, setNewTodoInputs] = useState({
    title: "",
    details: "",
  });
  const [openAddDialog, setOpenAddDialog] = useState(false);

 
  function handleAddTodo() {
    //create object to new Todo
    const newTodo = {
      id: uuidv7(),
      title: newTodoInputs.title,
      details: newTodoInputs.details,
      isCompleted: false,
    };
    setTodos([...todos, newTodo]);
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

  const todosList = todos.map((t) => {
    return <Todo key={t.id} todo={t}  />;
  });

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
            <Button onClick={handleClose}>الغاء</Button>
            <Button
              onClick={() => {
                handleAddTodo();
              }}
            >
              اضافة المهمة
            </Button>
          </DialogActions>
        </Dialog>
        {/*----- Add todo dialog ----*/}
        <ButtonGroup
          style={{ direction: "ltr", marginLeft: "50px" }}
          variant="contained"
          aria-label="Basic button group"
        >
          <Button>غير منجر</Button>
          <Button>منجر</Button>
          <Button>الكل</Button>
        </ButtonGroup>
        <div className="todos-container">{todosList}</div>
      </div>
    </main>
  );
}
