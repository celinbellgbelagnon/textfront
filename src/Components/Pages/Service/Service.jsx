import React, { useState, useEffect } from "react";
import axios from "axios";
import styles from "./Service.module.css";

const Service = () => {
  const [titre, setTitre] = useState("");
  const [description, setDescription] = useState("");
  const [prix, setPrix] = useState("");
  const [image, setImage] = useState(null);
  const [articles, setArticles] = useState([]);
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchArticles();
  }, []);

  const fetchArticles = async () => {
    try {
      const res = await axios.get("http://localhost:5000/article/get");
      setArticles(res.data);
    } catch (error) {
      console.error("Erreur récupération :", error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData();
      formData.append("titre", titre);
      formData.append("description", description);
      formData.append("prix", prix);
      if (image) formData.append("image", image);

      if (editingId) {
        await axios.put(`http://localhost:5000/article/update/${editingId}`, formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        setEditingId(null);
      } else {
        await axios.post("http://localhost:5000/article/add", formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
      }

      setTitre("");
      setDescription("");
      setPrix("");
      setImage(null);
      fetchArticles();
    } catch (error) {
      console.error(error);
      alert("Erreur lors de l'enregistrement !");
    }
  };

  const handleEdit = (article) => {
    setTitre(article.titre);
    setDescription(article.description);
    setPrix(article.prix);
    setEditingId(article.id);
  };

  const handleDelete = async (id) => {
  if (!window.confirm("Voulez-vous vraiment supprimer cet article ?")) return;
  try {
    await axios.delete(`http://localhost:5000/article/delete/${id}`);
    alert("Article supprimé ✅");
    fetchArticles(); // recharger la liste après suppression
  } catch (error) {
    console.error("Erreur suppression :", error);
    alert("Impossible de supprimer l'article ❌");
  }
};


  return (
    <div className={styles.container}>
      <h2>{editingId ? "Modifier l'article" : "Ajouter un article"}</h2>
      <form onSubmit={handleSubmit} className={styles.form}>
        <input
          type="text"
          placeholder="Titre"
          value={titre}
          onChange={(e) => setTitre(e.target.value)}
          required
        />
        <textarea
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />
        <input
          type="number"
          placeholder="Prix"
          value={prix}
          onChange={(e) => setPrix(e.target.value)}
          required
        />
        <input
          type="file"
          onChange={(e) => setImage(e.target.files[0])}
          accept="image/*"
        />
        <button type="submit">{editingId ? "Modifier" : "Ajouter"}</button>
      </form>

      <h3 className={styles.subtitle}>Articles enregistrés</h3>
      <div className={styles.articleList}>
        {articles.map((article) => (
          <div key={article.id} className={styles.articleCard}>
  {article.image && <img src={`http://localhost:5000${article.image}`} alt={article.titre} />}
  <h4>{article.titre}</h4>
  <p>{article.description}</p>
  <p><strong>Prix:</strong> {article.prix} FCFA</p>
  <button onClick={() => handleEdit(article)}>Modifier</button>
  <button onClick={() => handleDelete(article.id)}>Supprimer</button> {/* ← bouton */}
</div>

        ))}
      </div>
    </div>
  );
};

export default Service;
