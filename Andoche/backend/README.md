# TASKFLOW Backend

Backend API pour l'application mobile TASKFLOW construite avec Next.js 14, TypeScript, Prisma et PostgreSQL.

## Technologies utilisées

- **Next.js 14** - Framework React avec API Routes
- **TypeScript** - Langage de programmation
- **Prisma** - ORM pour la base de données
- **PostgreSQL** - Base de données relationnelle
- **JWT** - Authentification par token
- **bcryptjs** - Hachage des mots de passe
- **nodemailer** - Envoi d'emails pour la 2FA

## Prérequis

- Node.js 18+ et npm
- PostgreSQL installé et en cours d'exécution
- Un compte email pour l'envoi des codes 2FA (Gmail recommandé)

## Installation

1. Installer les dépendances :
```bash
npm install
```

2. Créer un fichier `.env` à la racine du dossier `backend` avec le contenu suivant :
```env
DATABASE_URL="postgresql://user:password@localhost:5432/taskflow?schema=public"
JWT_SECRET="your-super-secret-jwt-key-change-this-in-production"
OTP_SECRET="your-otp-secret-key"
EMAIL_HOST="smtp.gmail.com"
EMAIL_PORT=587
EMAIL_USER="your-email@gmail.com"
EMAIL_PASSWORD="your-app-password"
EMAIL_FROM="noreply@taskflow.com"
NEXTAUTH_URL="http://localhost:3000"
NODE_ENV="development"
```

**Note importante** : Pour Gmail, vous devez utiliser un "App Password" au lieu de votre mot de passe normal. Allez dans votre compte Google > Sécurité > Authentification à deux facteurs > Mots de passe des applications.

3. Configurer la base de données :
```bash
# Générer le client Prisma
npm run prisma:generate

# Exécuter les migrations
npm run prisma:migrate
```

4. (Optionnel) Ouvrir Prisma Studio pour visualiser la base de données :
```bash
npm run prisma:studio
```

## Démarrage

```bash
# Mode développement
npm run dev

# Mode production
npm run build
npm start
```

Le serveur démarre sur `http://localhost:3000`

## API Endpoints

### Authentification

- `POST /api/auth/register` - Inscription
  - Body: `{ "email": "string", "password": "string" }`
  
- `POST /api/auth/login` - Connexion (envoie un code 2FA)
  - Body: `{ "email": "string", "password": "string" }`
  
- `POST /api/auth/verify-2fa` - Vérification 2FA
  - Body: `{ "email": "string", "code": "string" }`
  - Retourne un token JWT
  
- `POST /api/auth/logout` - Déconnexion
  - Headers: `Authorization: Bearer <token>`

### Tâches

- `GET /api/tasks` - Récupérer toutes les tâches de l'utilisateur
  - Headers: `Authorization: Bearer <token>`
  
- `POST /api/tasks` - Créer une tâche (max 3 tâches actives)
  - Headers: `Authorization: Bearer <token>`
  - Body: `{ "title": "string", "description": "string?" }`
  
- `PATCH /api/tasks/:id` - Modifier une tâche
  - Headers: `Authorization: Bearer <token>`
  - Body: `{ "title": "string?", "description": "string?", "completed": "boolean?" }`
  
- `DELETE /api/tasks/:id` - Supprimer une tâche
  - Headers: `Authorization: Bearer <token>`

## Structure du projet

```
backend/
├── app/
│   └── api/
│       ├── auth/
│       │   ├── register/
│       │   ├── login/
│       │   ├── verify-2fa/
│       │   └── logout/
│       └── tasks/
│           ├── route.ts
│           └── [id]/
├── lib/
│   └── prisma.ts
├── prisma/
│   └── schema.prisma
├── utils/
│   ├── auth.ts
│   ├── email.ts
│   ├── jwt.ts
│   └── password.ts
└── package.json
```

## Notes de développement

- En mode développement, si l'envoi d'email échoue, le code OTP est affiché dans la console
- Les codes OTP sont stockés en mémoire et expirés après 10 minutes
- Les tokens JWT expirent après 7 jours
- La limite de 3 tâches actives est appliquée uniquement aux tâches non complétées
