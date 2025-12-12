import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import gameDuoLogo from "../../assets/gameduo-logo.png";
import matheusPhoto from "../../assets/matheus.jpg";
import arthurPhoto from "../../assets/arthur.jpg";
import valcacioPhoto from "../../assets/valcacio.jpg";
import lucioPhoto from "../../assets/lucio.jpg";
import silviaPhoto from "../../assets/silvia.jpg";
import neymarPhoto from "../../assets/neymar.jpg";
import leoPhoto from "../../assets/leo.jpg";
import viniPhoto from "../../assets/vini.jpg";

function Friends() {
  const navigate = useNavigate();
  const [friends, setFriends] = useState([
    { id: 1, name: "Matheus Zecão", avatar: matheusPhoto, following: false },
    { id: 2, name: "Arthur Paiva", avatar: arthurPhoto, following: false },
    { id: 3, name: "Valcacio", avatar: valcacioPhoto, following: false },
    { id: 4, name: "Lúcio Danixzt", avatar: lucioPhoto, following: false },
    { id: 5, name: "Silvia Costa", avatar: silviaPhoto, following: false },
    { id: 6, name: "NeymarJr.", avatar: neymarPhoto, following: false },
    { id: 7, name: "Léo Dias", avatar: leoPhoto, following: false },
    { id: 8, name: "Virginia e Vini Jr.", avatar: viniPhoto, following: false },
  ]);

  function toggleFollow(id) {
    setFriends((prev) =>
      prev.map((friend) =>
        friend.id === id ? { ...friend, following: !friend.following } : friend
      )
    );
  }

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <header style={styles.header}>
          <img src={gameDuoLogo} alt="GAME DUO" style={styles.logoImage} />
        </header>

        <h2 style={styles.title}>Meus Amigos</h2>
        <p style={styles.subtitle}>Esses são seus amigos no GAME DUO.</p>

        <div style={styles.list}>
          {friends.map((friend) => (
            <div key={friend.id} style={styles.card}>
              <img src={friend.avatar} alt={friend.name} style={styles.avatar} />
              <div style={styles.info}>
                <span style={styles.name}>{friend.name}</span>
                <button
                  onClick={() => toggleFollow(friend.id)}
                  style={
                    friend.following
                      ? { ...styles.followButton, ...styles.followOn }
                      : styles.followButton
                  }
                >
                  {friend.following ? "Deixou de ser amigo" : "Amigo"}
                </button>
              </div>
            </div>
          ))}
        </div>

        <button
          onClick={() => navigate("/RedeSocial")}
          style={styles.nextButton}
        >
          Próxima Página
        </button>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    width: "100vw",
    background:
      "radial-gradient(circle at top, #1d4ed8 0%, #020617 45%, #020617 100%)",
    display: "flex",
    justifyContent: "center",
    alignItems: "flex-start",
    padding: "32px 16px",
  },
  container: {
    width: "100%",
    maxWidth: "520px",
    background: "#020617",
    padding: "20px",
    borderRadius: "20px",
    boxShadow: "0 18px 45px rgba(0,0,0,0.7)",
    fontFamily: "Poppins, sans-serif",
    border: "1px solid rgba(148, 163, 184, 0.4)",
  },
  header: {
    display: "flex",
    justifyContent: "center",
    marginBottom: "24px",
  },
  logoImage: {
    width: "180px",
    height: "auto",
    borderRadius: "16px",
    boxShadow: "0 6px 20px rgba(0,0,0,0.5)",
    transition: "transform 0.3s ease",
  },
  title: {
    fontSize: "24px",
    fontWeight: "700",
    color: "#E5E7EB",
    marginBottom: "6px",
    textAlign: "center",
  },
  subtitle: {
    color: "#9CA3AF",
    fontSize: "14px",
    marginBottom: "20px",
    textAlign: "center",
  },
  list: {
    display: "flex",
    flexDirection: "column",
    gap: "14px",
  },
  card: {
    background: "#020617",
    padding: "12px",
    borderRadius: "14px",
    display: "flex",
    alignItems: "center",
    gap: "12px",
    border: "1px solid rgba(75, 85, 99, 0.8)",
    transition: "transform 0.2s ease, box-shadow 0.2s ease",
  },
  avatar: {
    width: "52px",
    height: "52px",
    borderRadius: "50%",
    objectFit: "cover",
    border: "2px solid #1D4ED8",
  },
  info: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    gap: "6px",
  },
  name: {
    fontSize: "16px",
    fontWeight: "600",
    color: "#E5E7EB",
  },
  followButton: {
    background: "transparent",
    border: "1px solid #1D4ED8",
    color: "#BFDBFE",
    padding: "6px 16px",
    borderRadius: "999px",
    cursor: "pointer",
    fontSize: "13px",
    fontWeight: "600",
    transition:
      "background 0.2s ease, color 0.2s ease, border-color 0.2s ease, transform 0.15s ease",
  },
  followOn: {
    background: "#22C55E",
    borderColor: "#22C55E",
    color: "#022C22",
    transform: "scale(1.02)",
  },
  nextButton: {
    width: "100%",
    padding: "12px",
    marginTop: "24px",
    background: "#1D4ED8",
    color: "#fff",
    border: "none",
    borderRadius: "12px",
    fontSize: "16px",
    fontWeight: "600",
    cursor: "pointer",
    transition: "0.2s ease",
  },
};

export default Friends;
