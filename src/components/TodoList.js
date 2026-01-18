import "./todolist.css";

// import components
import Todo from "./Todo";

//mui import
import Button from "@mui/material/Button";
import ButtonGroup from "@mui/material/ButtonGroup";
import AddIcon from '@mui/icons-material/Add';

export default function TodoList() {
  return (
    <main>
      <div className="main-container">
        <h1>مهامي</h1>
        <Button style={{float:"inline-start"}}  variant="contained">
          <AddIcon style={{color:""}}/>
        </Button>
        <ButtonGroup
          style={{ direction: "ltr", marginLeft:"50px"}}
          variant="contained"
          aria-label="Basic button group"
        >
          <Button>غير منجر</Button>
          <Button>منجر</Button>
          <Button>الكل</Button>
        </ButtonGroup>
        <div className="todos-container">
        <Todo />
        </div>
      </div>
    </main>
  );
}
