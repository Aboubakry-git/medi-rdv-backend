import jwt from 'jsonwebtoken';

export const protegerRoute = (req, res, next) => {
  let token;

  // On vérifie si le token est présent dans les en-têtes (Headers)
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    try {
      // On extrait le token (on enlève le mot "Bearer ")
      token = req.headers.authorization.split(' ')[1];

      // On vérifie la validité du token
      const decode = jwt.verify(token, process.env.JWT_SECRET);

      // On ajoute l'ID de l'utilisateur à la requête pour l'utiliser dans les contrôleurs
      req.utilisateur = decode;
      
      next(); // On laisse passer la requête
    } catch (erreur) {
      res.status(401).json({ message: 'Non autorisé, token invalide ou expiré.' });
    }
  }

  if (!token) {
    res.status(401).json({ message: 'Non autorisé, aucun token fourni.' });
  }
};
