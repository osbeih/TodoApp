import "./App.css";
import TodoList from "./components/TodoList";
import { TodosContext } from "./contexts/todosContext";
import { useState } from "react";

// uuid import
import { v4 as uuidv7 } from "uuid";

const initialTodos = [
  {
    id: uuidv7(),
    title: "عنوان المهمة",
    details: "التفاصيل",
    isCompleted: false,
  },
  {
    id: uuidv7(),
    title: "عنوان المهمة",
    details: "التفاصيل",
    isCompleted: false,
  },
  {
    id: uuidv7(),
    title: "عنوان المهمة",
    details: "hghghgh",
    isCompleted: false,
  },
];
function App() {
  const [todos, setTodos] = useState(initialTodos);

  return (
    <div className="App">
      <TodosContext.Provider value={{todos,setTodos}}>
        <TodoList />
      </TodosContext.Provider>
    </div>
  );
}

export default App;
