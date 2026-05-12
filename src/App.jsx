import { Routes, Route } from "react-router-dom";
import {useState} from "react";
import Sidebar from "./components/Sidebar";
import Home from "./pages/Home";
import TodoList from "./pages/TodoList";
import AddTodo from "./pages/AddTodo";

function App() {
  const[tasks , settasks] = useState([
    { id: 1, text: "Finalize React Syllabus", status: "Pending" },
    { id: 2, text: "Code Debugging Session", status: "Done" },
  ]);
  const addtask =(newtask)=>{
    settasks([...tasks , newtask ]);
  };
  
  return (
    <div className="d-flex min-vh-100">
      <Sidebar />

      <main className="flex-grow-1 p-4 bg-light">
        <Routes>
          <Route path="/" element={<Home />} />

          <Route path="/todos" element={<TodoList tasks={tasks} />} />

          <Route path="/todos/todo_tasks"element={<AddTodo addtask={addtask} />}
          />
        </Routes>
      </main>
    </div>
  );
}

export default App;