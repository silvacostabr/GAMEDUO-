// Feed.jsx - Componente que exibe os posts de jogos
import React, { useState, useEffect } from "react";
import { fetchGamePosts } from "../../data/posts"; // Função que busca os posts da RAWG API
import "./Feed.css"; // Estilos do feed

export default function Feed() {
  // Estado para armazenar os posts
  const [posts, setPosts] = useState([]);

  // useEffect executa apenas uma vez ao montar o componente
  useEffect(() => {
    const loadPosts = async () => {
      const fetchedPosts = await fetchGamePosts(); // Chama a função que busca os posts
      setPosts(fetchedPosts); // Atualiza o estado com os posts
    };

    loadPosts(); // Executa a função
  }, []);

  // Se ainda não carregou posts, mostra mensagem de carregando
  if (posts.length === 0)
    return (
      <p style={{ color: "white", textAlign: "center" }}>Carregando posts...</p>
    );

  return (
    <div className="feed-container">
      {/* Mapeia os posts e exibe cada um */}
      {posts.map((post, index) => (
        <div key={index} className="feed-card">
          {/* Cabeçalho do post: avatar + nome */}
          <div className="feed-header">
            <img src={post.avatar} alt={post.name} className="feed-avatar" />
            <span className="feed-username">{post.name}</span>
          </div>

          {/* Imagem do jogo */}
          <img
            src={post.gameImage}
            alt={`Imagem de ${post.name}`}
            className="feed-image"
          />

          {/* Texto/legenda do post */}
          <p className="feed-text">{post.text}</p>
        </div>
      ))}
    </div>
  );
}
