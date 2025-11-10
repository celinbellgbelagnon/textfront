import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import styles from "./Login.module.css";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post("http://localhost:5000/admin/login", {
        email,
        password,
      });

      alert("✅ Connexion réussie !");
      console.log("Utilisateur connecté :", res.data);

      setEmail("");
      setPassword("");

      // ✅ Vérifie si l'utilisateur est l'administrateur
      if (email === "admin@gmail.com") {
        navigate("/admin/dashboard"); // 🔁 Redirection vers le dashboard admin
      } else {
        navigate("/"); // Redirection vers la page d'accueil normale
      }
    } catch (error) {
      console.error(error);
      alert("❌ Email ou mot de passe incorrect");
    }
  };

  return (
    <div className={styles.container}>
      <h2>Connexion Administrateur</h2>
      <form onSubmit={handleLogin} className={styles.form}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Mot de passe"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button type="submit">Se connecter</button>
      </form>
    </div>
  );
};

export default Login;
