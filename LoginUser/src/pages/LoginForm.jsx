import "./LoginForm.css";
import { InputUsername } from "../components/inputfields/InputUsername";
import { InputPassword } from "../components/inputfields/InputPassword";
import { LoginButton } from "../components/buttons/LoginButton";
import { RegisterButton } from "../components/buttons/RegisterButton";

export function LoginForm({
  userName,
  handleUserNameChange,
  password,
  handlePasswordChange,
  handleLogin,
  handleRegister,
  error,
}) {
  return (
    <div className="login-form">
      <h1 className="form-heading">Login Form</h1>
      <InputUsername
        userName={userName}
        handleUserNameChange={handleUserNameChange}
      />
      <InputPassword
        password={password}
        handlePasswordChange={handlePasswordChange}
      />
      <div className="button-container">
        <LoginButton handleLogin={handleLogin} />
        <RegisterButton handleRegister={handleRegister} />

        {error && <p style={{ color: "red" }}>{error}</p>}
      </div>
    </div>
  );
}
