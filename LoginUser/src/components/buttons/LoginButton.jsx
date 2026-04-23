import "./LoginButton.css";

export function LoginButton({ handleLogin }) {
  return (
    <div>
      <button className="login-button"
      onClick={handleLogin}>Login</button>
    </div>
  );
}
