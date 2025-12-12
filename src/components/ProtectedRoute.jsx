// Importa o componente Navigate do React Router
// Usado para redirecionar o usuário para outra rota
import { Navigate } from "react-router-dom";

// Importa a função isLoggedIn do arquivo de utilitários de autenticação
// Essa função verifica se o usuário está logado
import { isLoggedIn } from "../utils/auth";

// Exporta o componente ProtectedRoute
// Recebe 'children' como props, que representa o conteúdo protegido
export default function ProtectedRoute({ children }) {

  // Verifica se o usuário NÃO está logado
  if (!isLoggedIn()) {
    // Se não estiver logado, redireciona para a página inicial ("/")
    return <Navigate to="/" />;
  }

  // Se estiver logado, retorna o conteúdo protegido normalmente
  return children;
}
