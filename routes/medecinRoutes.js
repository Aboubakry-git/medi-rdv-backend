import express from 'express';
import { MEDECINS } from '../config/medecins.js';

const routeur = express.Router();

routeur.get('/', (req, res) => {
  res.status(200).json(MEDECINS);
});

export default routeur;
