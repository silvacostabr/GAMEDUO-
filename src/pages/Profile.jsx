import React, { useState } from "react";

export default function Profile() {

    // ESTADOS NOVOS -----------------------------
    const [showFollowing, setShowFollowing] = useState(false);
    const [followingList, setFollowingList] = useState([]);

    // Função para abrir a aba lateral e carregar a API
    const openFollowing = async () => {
        setShowFollowing(true);

        try {
            const res = await fetch("https://randomuser.me/api/?results=20");
            const data = await res.json();
            setFollowingList(data.results);
        } catch (err) {
            console.log("Erro ao carregar usuários:", err);
        }
    };

    // Fechar a aba
    const closeFollowing = () => setShowFollowing(false);



    // IMAGENS DO FEED (GAMER)
    const photos = [
        "https://images.unsplash.com/photo-1593642532973-d31b6557fa68?w=800&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1612198188060-c7c2a3b66eae",
        "https://images.unsplash.com/photo-1542751371-adc38448a05e",
        "https://images.unsplash.com/photo-1550745165-9bc0b252726f",
        "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=800&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1593642532973-d31b6557fa68"
    ];

    // IMAGENS DOS DESTAQUES
    const stories = [
        "https://images.unsplash.com/photo-1593305841991-05c297ba4575", 
        "https://images.unsplash.com/photo-1542751371-adc38448a05e",
        "https://images.unsplash.com/photo-1525182008055-f88b95ff7980"
    ];

    // NOMES DOS DESTAQUES
    const nomes = ["Setup", "Jogos", "Clipes"];

    return (
        <div style={styles.page}>
            <div style={styles.container}>

                {/* HEADER */}
                <div style={styles.header}>
                    <button 
                        style={styles.backBtn}
                        onClick={() => window.location.href = "/"}
                    >
                        ← Voltar
                    </button>

                    <h2>DieguinMtaRino</h2>
                    <div>
                        <button style={styles.btn}>Editar perfil</button>
                        <button style={styles.icon}>⚙</button>
                    </div>
                </div>

                {/* PERFIL */}
                <div style={styles.top}>
                    <img
                        src="https://images.unsplash.com/photo-1527980965255-d3b416303d12"
                        alt="Perfil"
                        style={styles.profilePhoto}
                    />

                    <div style={styles.info}>
                        <div style={styles.stats}>
                            <span><strong>89</strong> publicações</span>
                            <span><strong>2.4k</strong> seguidores</span>

                            {/* AGORA "SEGUINDO" ABRE A ABA */}
                            <span onClick={openFollowing} style={{ cursor: "pointer" }}>
                                <strong>321</strong> seguindo
                            </span>
                        </div>

                        <div style={styles.bio}>
                            <strong>Dieguin • 54 anos</strong>
                            <p>
                                🎮 Gamer raiz desde o cartucho <br />
                                🔫 FPS | 🧙 RPG | 🌍 Mundo aberto <br />
                                🏆 Caçador de conquistas <br />
                                🚀 Sempre no próximo level
                            </p>
                        </div>
                    </div>
                </div>

                {/* DESTAQUES */}
                <div style={styles.highlights}>
                    {stories.map((img, i) => (
                        <div key={i} style={styles.highlight}>
                            <img src={img} alt={nomes[i]} style={styles.highlightImg} />
                            <span>{nomes[i]}</span>
                        </div>
                    ))}
                </div>

                {/* TABS */}
                <div style={styles.tabs}>
                    <span style={styles.active}>PUBLICAÇÕES</span>
                    <span>REELS</span>
                    <span>MARCADOS</span>
                </div>

                {/* FEED */}
                <div style={styles.feed}>
                    {photos.map((img, i) => (
                        <img key={i} src={img} alt={`Post ${i + 1}`} style={styles.feedImg} />
                    ))}
                </div>
            </div>


            {/* ABA LATERAL — LISTA DE SEGUINDO */}
            {showFollowing && (
                <div style={styles.followingPanel}>
                    
                    <div style={styles.followingHeader}>
                        <h3>Seguindo</h3>
                        <button onClick={closeFollowing} style={styles.closeBtn}>✖</button>
                    </div>

                    <div style={styles.followingList}>
                        {followingList.map((u, i) => (
                            <div key={i} style={styles.followCard}>
                                
                                <img 
                                    src={u.picture.medium} 
                                    alt="foto"
                                    style={styles.followImg}
                                />

                                <div>
                                    <strong>{u.name.first} {u.name.last}</strong>
                                    <p style={{ margin: 0, fontSize: 12 }}>{u.location.country}</p>
                                </div>

                                <button style={styles.followBtn}>Amigos</button>
                            </div>
                        ))}
                    </div>

                </div>
            )}

        </div>
    );
}

const styles = {

    page: {
        background: "linear-gradient(135deg, #4b0ca8, #1e0038)",
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        color: "white",
        position: "relative"
    },

    container: {
        width: "100%",
        maxWidth: 1000,
        padding: "20px"
    },

    header: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: "25px"
    },

    backBtn: {
        background: "rgba(255,255,255,0.08)",
        border: "1px solid rgba(255,255,255,0.3)",
        color: "white",
        padding: "6px 14px",
        borderRadius: 6,
        cursor: "pointer"
    },

    btn: {
        background: "#222",
        color: "white",
        border: "1px solid #444",
        padding: "6px 14px",
        borderRadius: 5,
        cursor: "pointer",
        marginRight: 10
    },

    icon: {
        background: "transparent",
        color: "white",
        border: "none",
        fontSize: 16,
        cursor: "pointer"
    },

    top: {
        display: "flex",
        gap: 50,
        marginBottom: 20,
        alignItems: "center"
    },

    profilePhoto: {
        width: 150,
        height: 150,
        borderRadius: "50%",
        objectFit: "cover",
        border: "2px solid #444"
    },

    info: {
        flex: 1
    },

    stats: {
        display: "flex",
        gap: 40,
        marginBottom: 15
    },

    bio: {
        fontSize: 14,
        lineHeight: "1.4"
    },

    highlights: {
        display: "flex",
        justifyContent: "center",
        gap: 40,
        marginTop: 25,
        marginBottom: 15
    },

    highlight: {
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        fontSize: 12
    },

    highlightImg: {
        width: 85,
        height: 85,
        borderRadius: "50%",
        objectFit: "cover",
        border: "2px solid #555",
        marginBottom: 6
    },

    tabs: {
        display: "flex",
        justifyContent: "center",
        gap: 50,
        margin: "20px 0",
        fontSize: 13,
        color: "#aaa"
    },

    active: {
        color: "white",
        borderBottom: "2px solid white",
        paddingBottom: 5
    },

    feed: {
        display: "grid",
        gridTemplateColumns: "repeat(3, 1fr)",
        gap: 18
    },

    feedImg: {
        width: "100%",
        height: 280,
        objectFit: "cover",
        borderRadius: 5,
        cursor: "pointer"
    },

    /* ------------------- NOVOS ESTILOS -------------------- */

    followingPanel: {
        position: "fixed",
        top: 0,
        right: 0,
        width: 350,
        height: "100vh",
        background: "#240042",
        padding: 20,
        boxShadow: "-4px 0 10px rgba(0,0,0,0.5)",
        overflowY: "auto",
        zIndex: 999
    },

    followingHeader: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 20
    },

    closeBtn: {
        background: "transparent",
        border: "none",
        color: "white",
        fontSize: 22,
        cursor: "pointer"
    },

    followingList: {
        display: "flex",
        flexDirection: "column",
        gap: 15
    },

    followCard: {
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "10px",
        background: "rgba(255,255,255,0.07)",
        borderRadius: 10
    },

    followImg: {
        width: 50,
        height: 50,
        borderRadius: "50%"
    },

    followBtn: {
        background: "#7200ff",
        border: "none",
        padding: "6px 12px",
        borderRadius: 6,
        color: "white",
        cursor: "pointer"
    }
};
