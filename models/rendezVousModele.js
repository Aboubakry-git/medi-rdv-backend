import pool from '../config/db.js';

// Créer un rendez-vous
export const creerRendezVous = async (utilisateur_id, date_rdv, heure_rdv, service) => {
  const resultat = await pool.query(
    `INSERT INTO rendez_vous (utilisateur_id, date_rdv, heure_rdv, service) 
     VALUES ($1, $2, $3, $4) 
     RETURNING *`,
    [utilisateur_id, date_rdv, heure_rdv, service]
  );
  return resultat.rows[0];
};

// Récupérer tous les rendez-vous d'un utilisateur spécifique
export const obtenirRendezVousParUtilisateur = async (utilisateur_id) => {
  const resultat = await pool.query(
    `SELECT * FROM rendez_vous 
     WHERE utilisateur_id = $1 AND statut != 'annule' AND date_rdv >= CURRENT_DATE
     ORDER BY date_rdv ASC, heure_rdv ASC`,
    [utilisateur_id]
  );
  return resultat.rows;
};

// Mettre à jour un rendez-vous
export const modifierRendezVous = async (id, utilisateur_id, date_rdv, heure_rdv, service, statut) => {
  const resultat = await pool.query(
    `UPDATE rendez_vous 
     SET date_rdv = $1, heure_rdv = $2, service = $3, statut = $4 
     WHERE id = $5 AND utilisateur_id = $6 
     RETURNING *`,
    [date_rdv, heure_rdv, service, statut, id, utilisateur_id]
  );
  return resultat.rows[0];
};

// Supprimer un rendez-vous
export const supprimerRendezVous = async (id, utilisateur_id) => {
  const resultat = await pool.query(
    'DELETE FROM rendez_vous WHERE id = $1 AND utilisateur_id = $2 RETURNING *',
    [id, utilisateur_id]
  );
  return resultat.rows[0];
};

// Récupérer l'historique (RDV annulés ou passés)
export const obtenirHistoriqueParUtilisateur = async (utilisateur_id) => {
  const resultat = await pool.query(
    `SELECT * FROM rendez_vous 
     WHERE utilisateur_id = $1 AND (statut = 'annule' OR date_rdv < CURRENT_DATE)
     ORDER BY date_rdv DESC, heure_rdv DESC`,
    [utilisateur_id]
  );
  return resultat.rows;
};

// Annuler un rendez-vous (Soft Delete)
export const annulerRendezVousParId = async (id, utilisateur_id) => {
  const resultat = await pool.query(
    `UPDATE rendez_vous 
     SET statut = 'annule' 
     WHERE id = $1 AND utilisateur_id = $2 
     RETURNING *`,
    [id, utilisateur_id]
  );
  return resultat.rows[0];
};
