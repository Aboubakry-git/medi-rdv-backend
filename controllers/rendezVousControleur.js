import { 
  creerRendezVous, 
  obtenirRendezVousParUtilisateur, 
  modifierRendezVous, 
  supprimerRendezVous, 
  obtenirHistoriqueParUtilisateur, 
  annulerRendezVousParId 
} from '../models/rendezVousModele.js';

// --- CRÉER UN RDV ---
export const ajouterRendezVous = async (req, res) => {
  try {
    const { date_rdv, heure_rdv, service } = req.body;
    const utilisateur_id = req.utilisateur.id; // Récupéré grâce au middleware

    if (!date_rdv || !heure_rdv || !service) {
      return res.status(400).json({ message: 'Veuillez remplir tous les champs (date, heure, service).' });
    }

    const nouveauRdv = await creerRendezVous(utilisateur_id, date_rdv, heure_rdv, service);
    res.status(201).json({ message: 'Rendez-vous créé avec succès', rendez_vous: nouveauRdv });
  } catch (erreur) {
    console.error(erreur);
    res.status(500).json({ message: 'Erreur lors de la création du rendez-vous.' });
  }
};

// --- LISTER LES RDV DE L'UTILISATEUR ---
export const listerRendezVous = async (req, res) => {
  try {
    const utilisateur_id = req.utilisateur.id;
    const rdvs = await obtenirRendezVousParUtilisateur(utilisateur_id);
    res.status(200).json(rdvs);
  } catch (erreur) {
    console.error(erreur);
    res.status(500).json({ message: 'Erreur lors de la récupération des rendez-vous.' });
  }
};

// --- MODIFIER UN RDV ---
export const mettreAJourRendezVous = async (req, res) => {
  try {
    const { id } = req.params;
    const { date_rdv, heure_rdv, service, statut } = req.body;
    const utilisateur_id = req.utilisateur.id;

    const rdvModifie = await modifierRendezVous(id, utilisateur_id, date_rdv, heure_rdv, service, statut);

    if (!rdvModifie) {
      return res.status(404).json({ message: 'Rendez-vous non trouvé ou non autorisé.' });
    }

    res.status(200).json({ message: 'Rendez-vous mis à jour', rendez_vous: rdvModifie });
  } catch (erreur) {
    console.error(erreur);
    res.status(500).json({ message: 'Erreur lors de la modification.' });
  }
};

// --- ANNULER UN RDV (SOFT DELETE) ---
export const annulerRendezVous = async (req, res) => {
  try {
    const { id } = req.params;
    const utilisateur_id = req.utilisateur.id;

    const rdvAnnule = await annulerRendezVousParId(id, utilisateur_id);

    if (!rdvAnnule) {
      return res.status(404).json({ message: 'Rendez-vous non trouvé.' });
    }

    res.status(200).json({ message: 'Rendez-vous annulé avec succès.', rendez_vous: rdvAnnule });
  } catch (erreur) {
    console.error(erreur);
    res.status(500).json({ message: 'Erreur lors de l\'annulation.' });
  }
};

// --- HISTORIQUE ---
export const listerHistorique = async (req, res) => {
  try {
    const utilisateur_id = req.utilisateur.id;
    const historique = await obtenirHistoriqueParUtilisateur(utilisateur_id);
    res.status(200).json(historique);
  } catch (erreur) {
    console.error(erreur);
    res.status(500).json({ message: 'Erreur lors de la récupération de l\'historique.' });
  }
};
