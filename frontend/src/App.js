import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";
import LoginPage from "./pages/LoginPage";
import Dashboard from "./pages/Dashboard";
import UserData from "./pages/UserData";
import Tasks from "./pages/Tasks";

export default function App() {
  const [loggedIn, setLoggedIn] = useState(false);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LoginPage onLogin={() => setLoggedIn(true)} />} />
        {loggedIn && (
          <Route path="/dashboard" element={<Dashboard />}>
            <Route path="user" element={<UserData />} />
            <Route path="tasks" element={<Tasks />} />
          </Route>
        )}
      </Routes>
    </BrowserRouter>
  );
}