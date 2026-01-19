import "./todo.css";

//mui imports
import IconButton from "@mui/material/IconButton";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import CheckIcon from "@mui/icons-material/Check";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import TextField from "@mui/material/TextField";

import { useContext, useState } from "react";
import { TodosContext } from "../contexts/todosContext";
import { Details } from "@mui/icons-material";

export default function Todo({ todo }) {
  const { todos, setTodos } = useContext(TodosContext);
  const [updateTodo, setUpdateTodo] = useState({
    title: todo.title,
    details: todo.details,
  });

  function handleCheckClick() {
    // handelCheck(todo.id);
    const updateTodoCheck = todos.map((t) => {
      if (t.id === todo.id) {
        t.isCompleted = !t.isCompleted;
      }
      return t;
    });
    setTodos(updateTodoCheck);
    localStorage.setItem("todos", JSON.stringify(updateTodoCheck));
  }

  const [openDeleteDialog, setOpenDeleteDialog] = useState(false);

  function handleCloseDeleteDialog() {
    setOpenDeleteDialog(false);
  }

  // handle delete confirm
  function handleDeleteTodo() {
    const updatedTodos = todos.filter((t) => {
      if (t.id == todo.id) {
        return false;
      } else {
        return true;
      }
    });
    setTodos(updatedTodos);
    localStorage.setItem("todos", JSON.stringify(updatedTodos));
    setOpenEditDialog(false);
  }

  const [openEditDialog, setOpenEditDialog] = useState(false);

  function handleEditTodo() {
    const editTodo = todos.map((t) => {
      if (t.id == todo.id) {
        return { ...t, title: updateTodo.title, details: updateTodo.details };
      } else {
        return t;
      }
    });
    setTodos(editTodo);
    localStorage.setItem("todos", JSON.stringify(editTodo));
    setOpenEditDialog(false);
  }

  function handleCloseEditDialoag() {
    setOpenEditDialog(false);
  }

  return (
    <section>
      <div className="todo-container">
        <div>
          <h3 style={{textDecoration: todo.isCompleted ? "line-through" : "none"}}>{todo.title}</h3>
          <p>{todo.details ? todo.details : "----"}</p>
        </div>
        <div>
          <IconButton
            aria-label="delete"
            onClick={() => {
              handleCheckClick();
            }}
            style={{
              width: "30p",
              height: "30px",
              margin: "4px ",
              color: todo.isCompleted ? "white" : "green",
              background: todo.isCompleted ? "green" : "white",
            }}
          >
            <CheckIcon className="check-icon" />
          </IconButton>
          <IconButton
            style={{
              width: "30p",
              height: "30px",
              margin: "4px ",
              background: "white",
            }}
            aria-label="delete"
            onClick={() => {
              setOpenEditDialog(true);
            }}
          >
            <EditIcon className="edit-icon" />
          </IconButton>
          <IconButton
            style={{
              width: "30p",
              height: "30px",
              margin: "4px ",
              background: "white",
            }}
            aria-label="delete"
            onClick={() => {
              setOpenDeleteDialog(true);
            }}
          >
            <DeleteIcon className="delete-icon" />
          </IconButton>
        </div>
      </div>
      {/* delete confirm dialog */}
      <Dialog
        open={openDeleteDialog}
        onClose={handleCloseDeleteDialog}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
      >
        <DialogTitle id="alert-dialog-title">{"حذف المهمة!"}</DialogTitle>
        <DialogContent>
          <DialogContentText id="alert-dialog-description">
            لا يمكنك التراجع عن الحذف
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseDeleteDialog}>تراجع</Button>
          <Button onClick={handleDeleteTodo} autoFocus>
            حذف
          </Button>
        </DialogActions>
      </Dialog>
      {/*== delete confirm dialog ==*/}
      {/*=== Edit todo dialog ====*/}
      <Dialog
        style={{ marginBottom: "150px" }}
        open={openEditDialog}
        onClose={() => {
          setOpenEditDialog(false);
        }}
      >
        <DialogTitle>تعديل المهمة</DialogTitle>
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
              value={updateTodo.title}
              onChange={(e) => {
                setUpdateTodo({ ...updateTodo, title: e.target.value });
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
              value={updateTodo.details}
              onChange={(e) => {
                setUpdateTodo({ ...updateTodo, details: e.target.value });
              }}
            />
          </div>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseEditDialoag}>الغاء</Button>
          <Button onClick={handleEditTodo}>حفظ التعديل</Button>
        </DialogActions>
      </Dialog>
      {/*----- Add todo dialog ----*/}
    </section>
  );
}
