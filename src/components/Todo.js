import "./todo.css";

//mui imports
import IconButton from "@mui/material/IconButton";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from '@mui/icons-material/Edit';
import CheckIcon from '@mui/icons-material/Check';

export default function Todo() {
  return (
    <section>
      <div className="todo-container">
        <div>
          <h3>عنوان المهمة</h3>
          <p>تفاصيل المهمة</p>
        </div>
        <div>
          <IconButton aria-label="delete">
            <CheckIcon />
          </IconButton>
          <IconButton aria-label="delete">
            <EditIcon  />
          </IconButton>
          <IconButton aria-label="delete">
            <DeleteIcon />
          </IconButton>
        </div>
      </div>
    </section>
  );
}
