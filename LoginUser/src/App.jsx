import { Routes, Route, useNavigate } from "react-router-dom";
import { loginUser } from "./api";
import { LoginForm } from "./pages/LoginForm";
import { useState } from "react";
import "./App.css";
import { HomePage } from "./pages/HomePage";
import { RegisterForm } from "./pages/RegisterForm";

function App() {
  const navigate = useNavigate();

  const [userName, setUserName] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);

  function handleUserNameChange(event) {
    setUserName(event.target.value);
  }

  function handlePasswordChange(event) {
    setPassword(event.target.value);
  }

  function handleLogin() {
    if (userName === "" || password === "") {
      setError("Please enter both username and password");
      return;
    }
    loginUser(userName, password)
      .then((data) => {
        console.log("Login successful:", data);
        navigate("/home");
      })
      .catch((error) => {
        setError(error);
      });
  }

  function handleRegister() {
    navigate("/register");
  }

  return (
    <Routes>
      <Route
        path="/"
        element={
          <LoginForm
            userName={userName}
            handleUserNameChange={handleUserNameChange}
            password={password}
            handlePasswordChange={handlePasswordChange}
            handleLogin={handleLogin}
            handleRegister={handleRegister}
            error={error}
          />
        }
      />
      <Route path="/home" element={<HomePage userName={userName} />} />
      <Route path="/register" element={<RegisterForm />} />
    </Routes>
  );
}

export default App;
