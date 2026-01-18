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
          <IconButton className="icon-button"  aria-label="delete">
            <CheckIcon className="check-icon"/>
          </IconButton>
          <IconButton className="icon-button" aria-label="delete">
            <EditIcon  className="edit-icon"/>
          </IconButton>
          <IconButton className="icon-button" aria-label="delete">
            <DeleteIcon className="delete-icon"/>
          </IconButton>
        </div>
      </div>
    </section>
  );
}
