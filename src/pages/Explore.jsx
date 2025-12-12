import React, { useState } from "react";
import "../styles/Explore.css";


export default function Explore({ onBack }) {

  // Armazena o texto digitado na busca
  const [search, setSearch] = useState("");

  // Lista fixa de jogadores
  const people = [
    { name: "Carlão games", msg: "Vamos Jogar Um fortnite?", img: "https://i.pravatar.cc/150?img=11" },
    { name: "Ana Play", msg: "Precisando de um duo no Valorant!", img: "https://i.pravatar.cc/150?img=32" },
    { name: "Mercos FBS", msg: "Time formado pra CS2!!", img: "https://i.pravatar.cc/150?img=5" },
    { name: "Jale Games", msg: "Alguém ai joga Free Fire?", img: "https://i.pravatar.cc/150?img=19" },
    { name: "LooCraft", msg: "Minezin sobrevivência vamos!?", img: "https://i.pravatar.cc/150?img=44" },
    { name: "Rata Pro", msg: "Alguém pra um Lolzinho?", img: "https://i.pravatar.cc/150?img=48" },
    { name: "Viciado em LeL", msg: "Bora jogar!", img: "https://i.pravatar.cc/150?img=13" }
  ];

  // Controla quem está sendo seguido
  const [following, setFollowing] = useState({});

  // Alterna entre seguir / seguindo
  const toggleFollow = (name) => {
    setFollowing(prev => ({
      ...prev,
      [name]: !prev[name]
    }));
  };

  // Filtra pessoas conforme a busca
  const filtered = people.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="explore-container">

      {/* Botão de voltar */}
      <button className="back-btn" onClick={onBack}>⬅ Voltar</button>

      <h2 className="explore-title">Explorar 🔎</h2>

      {/* Campo de busca */}
      <input
        className="explore-search"
        placeholder="Pesquisar pessoas..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* Lista de usuários */}
      <div className="explore-list">
        {filtered.map((p, i) => (
          <div className="explore-card" key={i}>

            {/* Botão de seguir */}
            <button className="follow-btn" onClick={() => toggleFollow(p.name)}>
              {following[p.name] ? "✔ Seguindo" : "Seguir"}
            </button>

            {/* Imagem do perfil */}
            <img src={p.img} className="explore-avatar" alt="profile" />

            {/* Nome e mensagem */}
            <div>
              <h3 className="explore-name">{p.name}</h3>
              <p className="explore-msg">{p.msg}</p>
            </div>

          </div>
        ))}
      </div>

    </div>
  );
}
