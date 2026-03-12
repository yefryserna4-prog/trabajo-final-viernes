import { Link } from "react-router-dom";

function RegisterPage() {
  return (
    <div>
      <h2>Register</h2>

      <input type="email" placeholder="Email" />
      <br />
      <input type="password" placeholder="Password" />
      <br />
      <button>Crear cuenta</button>

      <p>
        ¿Ya tienes cuenta? <Link to="/login">Inicia sesión</Link>
      </p>
    </div>
  );
}

export default RegisterPage;
