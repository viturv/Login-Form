import "./InputPassword.css";

export function InputPassword({ password, handlePasswordChange }) {

  return (
    <div>
      <input
        type="password"
        className="password-input"
        placeholder="Password"
        onChange={handlePasswordChange}
        value={password}
      />
    </div>
  );
}
