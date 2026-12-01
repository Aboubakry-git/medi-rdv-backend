import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { trouverUtilisateurParEmail, creerUtilisateur } from '../models/utilisateurModele.js';

// --- INSCRIPTION ---
export const inscription = async (req, res) => {
  try {
    const { nom, email, mot_de_passe } = req.body;

    // 1. Vérifier si l'utilisateur existe déjà
    const utilisateurExistant = await trouverUtilisateurParEmail(email);
    if (utilisateurExistant) {
      return res.status(400).json({ message: 'Cet email est déjà utilisé.' });
    }

    // 2. Hasher le mot de passe (Sécurité Bcrypt)
    const sel = await bcrypt.genSalt(10);
    const motDePasseHashe = await bcrypt.hash(mot_de_passe, sel);

    // 3. Créer l'utilisateur dans la base
    const nouvelUtilisateur = await creerUtilisateur(nom, email, motDePasseHashe);

    // 4. Générer le Token JWT
    const token = jwt.sign(
      { id: nouvelUtilisateur.id, email: nouvelUtilisateur.email }, 
      process.env.JWT_SECRET, 
      { expiresIn: '24h' }
    );

    res.status(201).json({
      message: 'Utilisateur créé avec succès',
      token,
      utilisateur: nouvelUtilisateur
    });
  } catch (erreur) {
    console.error(erreur);
    res.status(500).json({ message: 'Erreur serveur lors de l\'inscription.' });
  }
};

// --- CONNEXION ---
export const connexion = async (req, res) => {
  try {
    const { email, mot_de_passe } = req.body;

    // 1. Chercher l'utilisateur
    const utilisateur = await trouverUtilisateurParEmail(email);
    if (!utilisateur) {
      return res.status(401).json({ message: 'Email ou mot de passe incorrect.' });
    }

    // 2. Vérifier le mot de passe
    const motDePasseValide = await bcrypt.compare(mot_de_passe, utilisateur.mot_de_passe);
    if (!motDePasseValide) {
      return res.status(401).json({ message: 'Email ou mot de passe incorrect.' });
    }

    // 3. Générer le Token JWT
    const token = jwt.sign(
      { id: utilisateur.id, email: utilisateur.email }, 
      process.env.JWT_SECRET, 
      { expiresIn: '24h' }
    );

    res.status(200).json({
      message: 'Connexion réussie',
      token,
      utilisateur: { 
        id: utilisateur.id, 
        nom: utilisateur.nom, 
        email: utilisateur.email 
      }
    });
  } catch (erreur) {
    console.error(erreur);
    res.status(500).json({ message: 'Erreur serveur lors de la connexion.' });
  }
};
