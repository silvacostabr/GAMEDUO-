import { Link, useNavigate } from "react-router-dom";
import { useRef, useState, useEffect } from "react";
import api from "../../service/api";
import "./style.css";

function Login() {
  const inputName = useRef();
  const inputEmail = useRef();
  const [error, setError] = useState("");
  const navigate = useNavigate();

  // Redireciona automaticamente se usuário já estiver logado
  useEffect(() => {
    const loggedUser = localStorage.getItem("user");
    if (loggedUser) {
      navigate("/interface");
    }
  }, []);

  async function handleLogin() {
    const name = inputName.current.value.trim();
    const email = inputEmail.current.value.trim();

    if (!name || !email) {
      setError("Preencha nome e email!");
      return;
    }

    try {
      const response = await api.post("/usuarios/login", { name, email });

    if (response.status === 200) {
  // Salva os dados do usuário no localStorage
  localStorage.setItem("user", JSON.stringify(response.data));

  // Redireciona o usuário para a página "/interface"
  navigate("/interface");
}

    } catch (err) {
      if (err.response && err.response.status === 404) {
        setError("Usuário não encontrado!");
      } else {
        setError("Erro ao verificar usuário!");
      }
    }
  }

  return (
    <div className="container">
      <form className="login-box">
        <h1>Login</h1>
        <input
          type="text"
          placeholder="Digite seu nome"
          ref={inputName}
          required
        />
        <input
          type="email"
          placeholder="Digite seu email"
          ref={inputEmail}
          required
        />
        {error && <p style={{ color: "red", textAlign: "center" }}>{error}</p>}
        <button type="button" onClick={handleLogin}>Entrar</button>
        <div id="tela">
          <Link to="/"><h3>Voltar para cadastro</h3></Link>
        </div>
      </form>
    </div>
  );
}

export default Login;
