import React, { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./components/Login";
import TaskList from "./components/TaskList";
import TaskForm from "./components/TaskForm";

function App() {
  const [token, setToken] = useState(null);

  // 🔥 keep user logged in on refresh
  useEffect(() => {
    const saved = localStorage.getItem("token");
    if (saved) setToken(saved);
  }, []);

  const logout = () => {
    localStorage.removeItem("token");
    setToken(null);
  };

  return (
    <BrowserRouter>
      <Routes>
        {/* LOGIN */}
        <Route
          path="/"
          element={
            token ? <Navigate to="/tasks" /> : <Login setToken={setToken} />
          }
        />

        {/* TASK LIST */}
        <Route
          path="/tasks"
          element={
            token ? (
              <TaskList logout={logout} />
            ) : (
              <Navigate to="/" />
            )
          }
        />

        {/* CREATE TASK */}
        <Route
          path="/create-task"
          element={token ? <TaskForm /> : <Navigate to="/" />}
        />

        {/* EDIT TASK */}
        <Route
          path="/edit-task/:id"
          element={token ? <TaskForm /> : <Navigate to="/" />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
