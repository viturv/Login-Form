import "./RegisterButton.css";

export function RegisterButton({ handleRegister }) {
  return (
    <div>
      <button className="register-button" onClick={handleRegister}>
        Register
      </button>
    </div>
  );
}
