import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import pool from './config/db.js';
import authRoutes from './routes/authRoutes.js';
import rendezVousRoutes from './routes/rendezVousRoutes.js';
import medecinRoutes from './routes/medecinRoutes.js';
import multer from 'multer';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config();

const app = express();

// Middlewares globaux
app.use(cors());

// 👇 SOLUTION : express.json() avec strict: false pour tolérer les corps "null" 👇
app.use(express.json({ strict: false }));

// Configuration de Multer pour l'upload
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    const nomUnique = Date.now() + '-' + file.originalname.replace(/\s+/g, '_');
    cb(null, nomUnique);
  }
});

const upload = multer({ storage });

// Dossier uploads accessible publiquement
app.use('/uploads', express.static('uploads'));

// Route d'upload
app.post('/api/upload', upload.single('image'), (req, res) => {
  console.log('Fichier reçu :', req.file); // Debug
  if (!req.file) {
    return res.status(400).json({ message: 'Aucun fichier envoyé.' });
  }
  const imageUrl = `${req.protocol}://${req.get('host')}/uploads/${req.file.filename}`;
  res.json({ imageUrl });
});

// Route de test
app.get('/', (req, res) => {
  res.json({ message: '🚀 API de gestion des rendez-vous opérationnelle !' });
});

// Branchement des routes
app.use('/api/auth', authRoutes);
app.use('/api/rendezvous', rendezVousRoutes);
app.use('/api/medecins', medecinRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, '0.0.0.0', () => {
  console.log(`🚀 Serveur démarré sur le port ${PORT}`);
});
