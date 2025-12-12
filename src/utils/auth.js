export function isLoggedIn() {
  return !!localStorage.getItem("user"); // retorna true se tiver usuário
}
