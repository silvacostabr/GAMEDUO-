// Importa React e o hook useState
import React, { useState } from "react";

// Importa os componentes das páginas/abas
import Feed from "../../components/feed/Feed";           // Feed de posts
import Explore from "../Explore";                         // Explorar
import Messages from "../../components/mensagem/Messages"; // Mensagens/chat
import Profile from "../Profile";                         // Perfil
import Settings from "../../components/settings/Settings"; // Configurações

// Importa CSS da página RedeSocial
import "../../styles/redeSocial.css";

export default function RedeSocial() {
  // Estado que controla qual aba está aberta
  // Inicialmente, a aba "home" está ativa
  const [currentTab, setCurrentTab] = useState("home");

  return (
    <div className="redeSocial-container">

      {/* ----------------- SIDEBAR ----------------- */}
      <div className="sidebar">
        <ul>
          {/* Cada li muda a aba ativa */}
          <li onClick={() => setCurrentTab("home")}>🏠 Home</li>
          <li onClick={() => setCurrentTab("explore")}>🔍 Explorar</li>
          <li onClick={() => setCurrentTab("messages")}>✉️ Mensagens</li>
          <li onClick={() => setCurrentTab("profile")}>👤 Perfil</li>
          <li onClick={() => setCurrentTab("settings")}>⚙️ Configurações</li>
        </ul>
      </div>

      {/* ----------------- ÁREA DE CONTEÚDO ----------------- */}
      <div className="content-area">

        {/* Aba Home - mostra o Feed */}
        {currentTab === "home" && <Feed />}

        {/* Aba Explorar */}
        {currentTab === "explore" && <Explore />}

        {/* Aba Mensagens/Chat */}
        {currentTab === "messages" && (
          // Passa a função onBack para o componente Messages
          // Quando o usuário clicar em "← Voltar", a aba volta para Home
          <Messages onBack={() => setCurrentTab("home")} />
        )}

        {/* Aba Perfil */}
        {currentTab === "profile" && <Profile />}

        {/* Aba Configurações */}
        {currentTab === "settings" && <Settings onBack={() => setCurrentTab("home")} />}
        {/* Adicionei onBack aqui também caso queira ter botão voltar dentro de Settings */}
      </div>
    </div>
  );
}
