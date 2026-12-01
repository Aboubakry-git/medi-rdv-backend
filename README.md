# 🏥 API MediRDV - Backend

API REST complète pour la gestion de rendez-vous médicaux. Développée avec **Node.js** et **Express**, elle communique avec une base de données **PostgreSQL** et sécurise les échanges via **JWT** et **Bcrypt**.

## 👥 Auteurs

**Groupe Kane-Ba** : Aboubakry Kane & Dieynaba Ba

*Projet réalisé dans le cadre du cours de Développement Mobile à l'EC2LT (École Centrale des Logiciels Libres et de Télécommunications).*

## 🛠️ Stack technique

| Technologie | Description |
|---|---|
| Node.js v24.22.3 | Environnement d'exécution JavaScript |
| Express v5.3.0 | Framework backend |
| PostgreSQL | Système de gestion de base de données |
| pg v8.23.1 | Client PostgreSQL pour Node.js |
| bcrypt v6.0.0 | Hachage des mots de passe |
| jsonwebtoken v9.0.3 | Authentification par token JWT |
| multer | Gestion des téléchargements de fichiers |
| dotenv v18.0.10 | Gestion des variables d'environnement |
| cors v2.8.6 | Gestion des requêtes cross-origin |
| nodemon v3.1.14 | Redémarrage automatique du serveur en développement |

## 🚀 Fonctionnalités de l'API

### 🔐 1. Authentification (`/api/auth`)

| Méthode | Endpoint | Description |
|---|---|---|
| `POST` | `/api/auth/inscription` | Création d'un compte utilisateur avec hachage du mot de passe via Bcrypt. |
| `POST` | `/api/auth/connexion` | Connexion de l'utilisateur et génération d'un token JWT. |

### 📅 2. Gestion des rendez-vous (`/api/rendezvous`)

Toutes les routes de cette section sont protégées par une authentification JWT.

| Méthode | Endpoint | Description |
|---|---|---|
| `POST` | `/api/rendezvous` | Créer un nouveau rendez-vous. |
| `GET` | `/api/rendezvous` | Lister les rendez-vous à venir de l'utilisateur connecté. |
| `GET` | `/api/rendezvous/historique` | Consulter l'historique des rendez-vous annulés ou passés. |
| `PUT` | `/api/rendezvous/:id` | Modifier un rendez-vous existant. |
| `DELETE` | `/api/rendezvous/:id` | Annuler un rendez-vous (suppression logique). |

### 👨‍⚕️ 3. Gestion des médecins (`/api/medecins`)

| Méthode | Endpoint | Description |
|---|---|---|
| `GET` | `/api/medecins` | Récupérer la liste statique des médecins disponibles. |

### 📸 4. Gestion des fichiers (`/api/upload`)

| Méthode | Endpoint | Description |
|---|---|---|
| `POST` | `/api/upload` | Télécharger une image, notamment pour les photos de profil. |
| `GET` | `/uploads/:filename` | Accéder publiquement aux images téléchargées. |

## ⚙️ Installation et lancement

### 1. Prérequis

Avant de commencer, assurez-vous d'avoir installé les outils suivants :

- [Node.js v24+](https://nodejs.org/)
- [PostgreSQL](https://www.postgresql.org/) installé et démarré.
- [Git](https://git-scm.com/)

### 2. Cloner le projet

```bash
git clone https://github.com/Aboubakry-git/medi-rdv-backend.git
cd rendezvous-api
```

### 3. Installer les dépendances

```bash
npm install
```

### 4. Configurer l'environnement

Créez un fichier `.env` à la racine du projet et ajoutez les variables suivantes :

```env
PORT=5000

DB_USER=votre_utilisateur
DB_PASSWORD=votre_mot_de_passe
DB_HOST=localhost
DB_PORT=5432
DB_NAME=gestion_rendezvous

JWT_SECRET=votre_cle_secrete_jwt
```

**Important :** Ne partagez jamais vos identifiants de base de données ou votre clé secrète JWT. Le fichier `.env` doit être ajouté au fichier `.gitignore` pour éviter de publier ces informations sur GitHub.

### 5. Créer la base de données et les tables

Créez la base de données PostgreSQL :

```sql
CREATE DATABASE gestion_rendezvous;
```

Assurez-vous ensuite que le dossier `uploads` existe à la racine du projet :

```bash
mkdir uploads
```

Exécutez le script SQL pour créer les tables nécessaires :

```bash
psql -U votre_utilisateur -d gestion_rendezvous -f database/schema.sql
```

### 6. Lancer le serveur

Pour démarrer le serveur en mode développement :

```bash
npm run dev
```

Le serveur sera accessible à l'adresse suivante :

```text
http://localhost:5000 ou http://IP_MACHINE:5000
```

## 🔒 Sécurité

L'API intègre plusieurs mécanismes de sécurité :

- **Bcrypt** : Hachage des mots de passe avant leur stockage en base de données.
- **JWT** : Authentification et protection des routes sensibles.
- **Variables d'environnement** : Protection des informations de connexion et des clés secrètes.
- **Suppression logique** : Annulation des rendez-vous sans suppression définitive des données.

## 📌 Informations complémentaires

Ce projet a été développé dans le cadre d'un travail académique en développement mobile à l'EC2LT.

**Groupe Kane-Ba**  
Aboubakry Kane & Dieynaba Ba
