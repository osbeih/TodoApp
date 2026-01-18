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

import { useContext, useState } from "react";
import { TodosContext } from "../contexts/todosContext";

export default function Todo({ todo }) {
  const { todos, setTodos } = useContext(TodosContext);

  function handleCheckClick() {
    // handelCheck(todo.id);
    const updateTodoCheck = todos.map((t) => {
      if (t.id === todo.id) {
        t.isCompleted = !t.isCompleted;
      }
      return t;
    });
    setTodos(updateTodoCheck);
  }

  const [open, setOpen] = useState(false);

  function handleClose() {
    setOpen(false);
  }

  // handle delete confirm
  function handleDeleteTodo() {
    const updatedTodoS = todos.filter((t) => {
      if (t.id == todo.id) {
        return false;
      } else {
        return true;
      }
    });

    setTodos(updatedTodoS);
  }

  return (
    <section>
      <div className="todo-container">
        <div>
          <h3>{todo.title}</h3>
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
              setOpen(true);
            }}
          >
            <DeleteIcon className="delete-icon" />
          </IconButton>
        </div>
      </div>
      {/* delete confirm dialog */}
      <Dialog
        open={open}
        onClose={handleClose}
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
          <Button onClick={handleClose}>تراجع</Button>
          <Button onClick={handleDeleteTodo} autoFocus>
            حذف
          </Button>
        </DialogActions>
      </Dialog>
      {/*== delete confirm dialog ==*/}
    </section>
  );
}
