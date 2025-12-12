// Importa React e o hook useState
import React, { useState } from "react";
import "./chat.css";


export default function Chat({ chat, onBack }) {

    // Armazena as mensagens do chat
    const [messages, setMessages] = useState(chat.messages);

    // Armazena a mensagem digitada
    const [input, setInput] = useState("");

    // Memória da conversa (humor, histórico etc)
    const [memory, setMemory] = useState({
        humor: "neutra",
        ultimaPergunta: null,
        assuntos: [],
        elogios: 0,
        flertes: 0
    });

    /* Remove acentos e padroniza texto */
    function normalizar(texto) {
        return texto
            .toLowerCase()
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "");
    }

    /* Escolhe comportamento da pessoa pelo nome */
    const personalidade = (() => {
        if (chat.name.includes("Valorant")) return { estilo: "competitiva", gosta: ["aim", "ranqueada"] };
        if (chat.name.includes("Fortnite")) return { estilo: "divertida", gosta: ["build", "skins"] };
        if (chat.name.includes("Apex")) return { estilo: "confiante", gosta: ["rushar", "sniper"] };
        if (chat.name.includes("Minecraft")) return { estilo: "fofa", gosta: ["construir"] };
        return { estilo: "neutra", gosta: ["jogar"] };
    })();

    /* Define o humor baseado na mensagem */
    function definirHumor(texto) {
        if (/linda|bonita/.test(texto)) return "timida";
        if (/saudade/.test(texto)) return "carinhosa";
        if (/bora/.test(texto)) return "animada";
        if (/idiota/.test(texto)) return "brava";
        return "neutra";
    }

    /* Gera a resposta da IA */
    function gerarResposta(msgOriginal) {
        const texto = normalizar(msgOriginal);
        const humor = definirHumor(texto);

        setMemory(prev => ({
            ...prev,
            humor,
            assuntos: [...prev.assuntos, msgOriginal]
        }));

        const respostasHumor = {
            timida: ["Ai obrigada 😳"],
            carinhosa: ["Também senti falta ❤️"],
            animada: ["BORA!! 🔥"],
            brava: ["Calma aí 😒"],
            neutra: null
        };

        if (humor !== "neutra") {
            return respostasHumor[humor][0];
        }

        return "Me conta mais 👀";
    }

    /* Envia mensagem */
    function enviarMensagem() {
        if (!input.trim()) return;

        const eu = { from: "me", text: input };
        setMessages(prev => [...prev, eu]);

        const copia = input;
        setInput("");

        setTimeout(() => {
            const resposta = gerarResposta(copia);
            setMessages(prev => [...prev, { from: "them", text: resposta }]);
        }, 700);
    }

    return (
        <div className="chat-container">

            {/* CABEÇALHO */}
            <div className="chat-header">
                <button className="back-btn" onClick={onBack}>← Voltar</button>
                <img src={chat.avatar} className="chat-header-avatar" />
                <h2>{chat.name}</h2>
            </div>

            {/* MENSAGENS */}
            <div className="chat-messages">
                {messages.map((msg, i) => (
                    <div
                        key={i}
                        className={`chat-bubble ${msg.from === "me" ? "me" : "them"}`}
                    >
                        {msg.text}
                    </div>
                ))}
            </div>

            {/* INPUT */}
            <div className="chat-input-area">
                <input
                    value={input}
                    onChange={e => setInput(e.target.value)}
                    onKeyDown={e => e.key === "Enter" && enviarMensagem()}
                    placeholder="Digite..."
                />
                <button onClick={enviarMensagem}>Enviar</button>
            </div>

        </div>
    );
}
