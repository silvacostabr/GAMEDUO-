// Importa React e o hook useState
import React, { useState } from "react";
// Importa o componente Chat para exibir as mensagens de cada chat
import Chat from "../chat/Chat";
// Importa o CSS do componente
import "./messages.css";

// Exporta o componente Messages
// Recebe a função onBack como props para voltar à tela anterior (ex: Home)
export default function Messages({ onBack }) {
    // Estado que armazena qual chat está aberto atualmente
    // null significa que nenhum chat está aberto
    const [openChat, setOpenChat] = useState(null);

    // Array com todos os 14 chats
    const chats = [
        {
            id: 1,
            name: "Lara ProPlayer",
            avatar: "https://i.pravatar.cc/150?img=47",
            preview: "Vai jogar Warzone hoje? 👀🔥",
            messages: [
                { from: "them", text: "Eii, vai jogar Warzone hoje? 👀🔥" },
                { from: "them", text: "Se quiser duo, só chamar 😎🎮" }
            ]
        },
        {
            id: 2,
            name: "Bruna Valorant",
            avatar: "https://i.pravatar.cc/150?img=12",
            preview: "Tô on no Valorant, bora ranqueada? 💜",
            messages: [
                { from: "them", text: "Tô on no Valorant 💜" },
                { from: "them", text: "Bora fechar aquela ranqueada?" }
            ]
        },
        {
            id: 3,
            name: "Camila Fortnite",
            avatar: "https://i.pravatar.cc/150?img=32",
            preview: "Fortnite hoje? Quero ganhar uma contigo! 💚",
            messages: [
                { from: "them", text: "Fortnite hoje? 💚" },
                { from: "them", text: "Quero ganhar uma contigo!" }
            ]
        },
        {
            id: 4,
            name: "Rafaella Apex",
            avatar: "https://i.pravatar.cc/150?img=58",
            preview: "Se for jogar Apex me chama 😎",
            messages: [
                { from: "them", text: "Se for jogar Apex me chama!" },
                { from: "them", text: "Hoje tô impossível 😂🔥" }
            ]
        },
        {
            id: 5,
            name: "Sofia Overwatch",
            avatar: "https://i.pravatar.cc/150?img=5",
            preview: "Partidinha de Overwatch mais tarde? ⭐",
            messages: [
                { from: "them", text: "Partidinha de Overwatch mais tarde? ⭐" },
                { from: "them", text: "Tô treinando uma Ashe insana 😎" }
            ]
        },
        {
            id: 6,
            name: "Isabela CS2",
            avatar: "https://i.pravatar.cc/150?img=15",
            preview: "CS2 hoje? Quero dar bala contigo 🔫🔥",
            messages: [
                { from: "them", text: "CS2 hoje? 🔫🔥" },
                { from: "them", text: "Se quiser duo, tô dentro!" }
            ]
        },
        {
            id: 7,
            name: "Marina GTA RP",
            avatar: "https://i.pravatar.cc/150?img=29",
            preview: "Vamos fazer caos no GTA RP? 😂🚗💥",
            messages: [
                { from: "them", text: "Vamos fazer caos no GTA RP? 😂🚗" },
                { from: "them", text: "Tenho umas ideias boas kkkkk" }
            ]
        },
        {
            id: 8,
            name: "Patrícia LoL",
            avatar: "https://i.pravatar.cc/150?img=45",
            preview: "Já logou no LoL? Quero duo bot 😍",
            messages: [
                { from: "them", text: "Já logou no LoL?" },
                { from: "them", text: "Quero duo bot contigo 😍" }
            ]
        },
        {
            id: 9,
            name: "Aline PUBG",
            avatar: "https://i.pravatar.cc/150?img=38",
            preview: "PUBG hoje? Bora jantar 🥇🍗",
            messages: [
                { from: "them", text: "PUBG hoje? 🍗" },
                { from: "them", text: "Bora pegar aquele top 1!" }
            ]
        },
        {
            id: 10,
            name: "Luana Rainbow Six",
            avatar: "https://i.pravatar.cc/150?img=20",
            preview: "Vem um R6zinho? Tô afiada 😏🔫",
            messages: [
                { from: "them", text: "Vem um R6zinho?" },
                { from: "them", text: "Tô afiada hoje 😏" }
            ]
        },
        {
            id: 11,
            name: "Gabriela Minecraft",
            avatar: "https://i.pravatar.cc/150?img=23",
            preview: "Vamo construir algo juntos no Minecraft? ⛏️💚",
            messages: [
                { from: "them", text: "Vamo construir algo no Minecraft? ⛏️💚" },
                { from: "them", text: "Tive umas ideias top!" }
            ]
        },
        {
            id: 12,
            name: "Natalia Rocket League",
            avatar: "https://i.pravatar.cc/150?img=56",
            preview: "Partida de Rocket League? Quero te carregar 😂🚗💨",
            messages: [
                { from: "them", text: "Partida de Rocket League? 😂🚗" },
                { from: "them", text: "Prometo tentar te carregar kkk" }
            ]
        },
        {
            id: 13,
            name: "Helena Fall Guys",
            avatar: "https://i.pravatar.cc/150?img=62",
            preview: "Fall Guys mais tarde? Vou te derrubar kkkk 🤣",
            messages: [
                { from: "them", text: "Fall Guys mais tarde? 🤣" },
                { from: "them", text: "Mas prometo não te derrubar… ou não 😜" }
            ]
        },
        {
            id: 14,
            name: "Débora Elden Ring",
            avatar: "https://i.pravatar.cc/150?img=67",
            preview: "Topo farmar boss contigo no Elden Ring? ⚔️🔥",
            messages: [
                { from: "them", text: "Topo farmar boss no Elden Ring?" },
                { from: "them", text: "Quero ver se tu aguenta 😈🔥" }
            ]
        }
    ];

    // Se um chat foi aberto, renderiza o componente Chat
    if (openChat) {
        return (
            <Chat
                chat={openChat}                   // Passa o chat selecionado
                onBack={() => setOpenChat(null)}  // Função para voltar à lista
            />
        );
    }

    // Tela de lista de chats
    return (
        <div className="messages-container">
            <h2 className="msgs-title">Mensagens ✉️</h2>

            {/* Botão de voltar para a tela anterior */}
            <button className="back-btn" onClick={onBack}>← Voltar</button>

            <div className="chat-list">
                {chats.map(chat => (
                    <div
                        key={chat.id}
                        className="chat-preview"
                        onClick={() => setOpenChat(chat)} // Abre o chat
                    >
                        <img src={chat.avatar} className="chat-avatar" />
                        <div>
                            <h3>{chat.name}</h3>
                            <p className="preview-text">{chat.preview}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
