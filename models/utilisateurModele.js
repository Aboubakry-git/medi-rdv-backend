import pool from '../config/db.js';

// Rechercher un utilisateur par son email
export const trouverUtilisateurParEmail = async (email) => {
  const resultat = await pool.query(
    'SELECT * FROM utilisateurs WHERE email = $1', 
    [email]
  );
  return resultat.rows[0];
};

// Créer un nouvel utilisateur
export const creerUtilisateur = async (nom, email, motDePasseHashe) => {
  const resultat = await pool.query(
    `INSERT INTO utilisateurs (nom, email, mot_de_passe) 
     VALUES ($1, $2, $3) 
     RETURNING id, nom, email, date_creation`,
    [nom, email, motDePasseHashe]
  );
  return resultat.rows[0];
};
