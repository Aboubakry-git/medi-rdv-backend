import express from 'express';
import { inscription, connexion } from '../controllers/authControleur.js';

const routeur = express.Router();

// Route POST /api/auth/inscription
routeur.post('/inscription', inscription);

// Route POST /api/auth/connexion
routeur.post('/connexion', connexion);

export default routeur;
