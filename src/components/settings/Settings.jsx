// Importa React
import React from "react";

// Exporta o componente Settings
// Recebe a função onBack como props, usada para voltar para a tela anterior
export default function Settings({ onBack }) {
    return (
        // Container principal centralizado
        <div style={styles.container}>
            {/* Card interno com fundo, padding e bordas arredondadas */}
            <div style={styles.card}>
                {/* Título da seção de configurações */}
                <h2 style={styles.title}>Configurações ⚙️</h2>

                {/* Lista de opções de configuração */}
                <ul style={styles.list}>
                    <li>🔐 Privacidade</li>
                    <li>🎨 Tema</li>
                    <li>👤 Editar Perfil</li>
                    <li>🔔 Notificações</li>
                    <li>📱 Conexões</li>
                </ul>

                {/* Botão de voltar */}
                <button style={styles.backBtn} onClick={onBack}>
                    ⬅ Voltar
                </button>
            </div>
        </div>
    );
}

// Objeto styles com todos os estilos inline do componente
const styles = {
    container: {
        width: "100%",               // ocupa 100% da largura
        height: "100vh",             // ocupa 100% da altura da tela
        background: "#0f0f0f",       // fundo escuro
        display: "flex",             // layout flexível
        justifyContent: "center",    // centraliza horizontalmente
        alignItems: "center",        // centraliza verticalmente
    },
    card: {
        background: "#1a1a1a",      // fundo do card
        padding: "30px",             // espaçamento interno
        borderRadius: "15px",        // bordas arredondadas
        width: "350px",              // largura fixa
        boxShadow: "0 0 20px rgba(0,0,0,0.4)", // sombra para profundidade
        color: "#fff",               // cor do texto
    },
    title: {
        marginBottom: "20px",        // espaço abaixo do título
        fontSize: "24px",            // tamanho da fonte
        textAlign: "center",         // centraliza texto
    },
    list: {
        listStyle: "none",           // remove marcadores padrão da lista
        padding: 0,                  // remove padding
        marginBottom: "25px",        // espaço abaixo da lista
        fontSize: "18px",            // tamanho da fonte
        display: "flex",             // layout flexível
        flexDirection: "column",     // itens empilhados verticalmente
        gap: "10px",                 // espaçamento entre itens
    },
    backBtn: {
        width: "100%",               // ocupa toda a largura do card
        padding: "10px",             // espaçamento interno
        background: "#ff004c",       // cor de fundo neon/rosa
        border: "none",              // remove borda padrão
        color: "#fff",               // cor do texto
        borderRadius: "10px",        // bordas arredondadas
        cursor: "pointer",           // cursor de mão ao passar
        fontSize: "16px",            // tamanho da fonte
    },
};
