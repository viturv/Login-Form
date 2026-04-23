import "./InputUsername.css";

export function InputUsername({ userName, handleUserNameChange }) {
  return (
    <div>
      <input
        type="text"
        className="username-input"
        placeholder="Username"
        onChange={handleUserNameChange}
        value={userName}
      />
    </div>
  );
}
