// Importa React
import React from "react";

// Importa o Feed (posts)
import Feed from "../../components/feed/Feed";

// Importa CSS da Home
import "../../styles/Homep.css";

export default function Home({ 
  openHome,        // Função para abrir aba Home
  openExplore,     // Função para abrir aba Explorar
  openMessages,    // Função para abrir aba Mensagens
  openProfile,     // Função para abrir aba Perfil
  openSettings     // Função para abrir aba Configurações
}) {
  return (
    <div className="home-background">

      {/* ----------------- SIDEBAR ----------------- */}
      <div className="sidebar">
        <ul>
          {/* Cada botão chama a função correspondente que muda a aba */}
          <li onClick={openHome} style={{ cursor: "pointer" }}>🏠 Home</li>
          <li onClick={openExplore} style={{ cursor: "pointer" }}>🔍 Explorar</li>
          <li onClick={openMessages} style={{ cursor: "pointer" }}>✉️ Mensagens</li>
          <li onClick={openProfile} style={{ cursor: "pointer" }}>👤 Perfil</li>
          <li onClick={openSettings} style={{ cursor: "pointer" }}>⚙️ Configurações</li>
        </ul>
      </div>

      {/* ----------------- ÁREA CENTRAL ----------------- */}
      <div className="content-area">
        {/* Título da Home */}
        <h2 className="home-title">GameDuo 🔥</h2>

        {/* Feed de posts */}
        <Feed />
      </div>
    </div>
  );
}
