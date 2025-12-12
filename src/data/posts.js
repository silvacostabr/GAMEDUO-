// posts.js - Busca posts de jogos da RAWG API
import axios from "axios";

// Sua chave da API RAWG
const API_KEY = "5324a2b983cc4fc79a363ee792572a2c";

// Função para buscar posts de jogos
export const fetchGamePosts = async () => {
  try {
    // Requisição à API RAWG para pegar jogos recentes/populares
    const response = await axios.get(
      `https://api.rawg.io/api/games?key=${API_KEY}&page_size=20`
    );

    // Mapeia os resultados da API para criar os posts
    const posts = response.data.results.map(game => ({
      name: game.name, // Nome do jogo
      avatar: game.background_image, // Avatar (imagem de fundo do jogo)
      text: `Quem topa jogar ${game.name}? Bora detonar juntos! 🎮🔥`, // Texto temático
      gameImage: game.background_image, // Imagem do jogo
    }));

    return posts; // Retorna array com posts
  } catch (error) {
    console.error("Erro ao buscar posts de games:", error);
    return []; // Retorna array vazio caso dê erro
  }
};
