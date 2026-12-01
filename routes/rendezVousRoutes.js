import express from 'express';
import { 
  ajouterRendezVous, 
  listerRendezVous, 
  mettreAJourRendezVous, 
  annulerRendezVous, 
  listerHistorique 
} from '../controllers/rendezVousControleur.js';
import { protegerRoute } from '../middlewares/authMiddleware.js';

const routeur = express.Router();

routeur.use(protegerRoute);

routeur.post('/', ajouterRendezVous);
routeur.get('/', listerRendezVous);
routeur.get('/historique', listerHistorique); 
routeur.put('/:id', mettreAJourRendezVous);
routeur.delete('/:id', annulerRendezVous); 

export default routeur;
