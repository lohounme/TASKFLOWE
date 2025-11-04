# TASKFLOW - Application Mobile TODO avec Authentification 2FA

Application mobile complète de gestion de tâches (Todo) avec authentification à deux facteurs, développée avec Flutter et Next.js.

## 📱 Vue d'ensemble

TASKFLOW est une application mobile permettant de gérer vos tâches quotidiennes avec les fonctionnalités suivantes :

- ✅ Authentification sécurisée avec 2FA par email
- ✅ Gestion des tâches (création, modification, suppression)
- ✅ Limitation à 3 tâches actives simultanément
- ✅ Interface moderne et intuitive
- ✅ Design responsive

## 🏗️ Architecture

Le projet est composé de deux parties principales :

### Backend (Next.js)
- API REST avec Next.js 14
- Base de données PostgreSQL avec Prisma
- Authentification JWT
- 2FA par email avec codes OTP
- Limitation à 3 tâches actives par utilisateur

### Frontend (Flutter)
- Application mobile multiplateforme
- Gestion d'état avec Provider
- Interface utilisateur moderne
- Stockage local avec SharedPreferences

## 📁 Structure du projet

```
Andoche/
├── backend/          # API Next.js
│   ├── app/
│   ├── lib/
│   ├── prisma/
│   ├── utils/
│   └── package.json
├── frontend/         # Application Flutter
│   └── lib/
│       ├── models/
│       ├── screens/
│       ├── services/
│       ├── widgets/
│       └── utils/
└── README.md
```

## 🚀 Installation rapide

### 1. Backend

```bash
cd backend
npm install
```

Créez un fichier `.env` :
```env
DATABASE_URL="postgresql://user:password@localhost:5432/taskflow?schema=public"
JWT_SECRET="your-secret-key"
EMAIL_HOST="smtp.gmail.com"
EMAIL_PORT=587
EMAIL_USER="your-email@gmail.com"
EMAIL_PASSWORD="your-app-password"
```

Initialisez la base de données :
```bash
npm run prisma:generate
npm run prisma:migrate
```

Démarrez le serveur :
```bash
npm run dev
```

### 2. Frontend

```bash
cd frontend
flutter pub get
```

Configurez l'URL de l'API dans `lib/utils/constants.dart` :
- Android Emulator : `http://10.0.2.2:3000/api`
- iOS Simulator : `http://localhost:3000/api`
- Appareil physique : `http://VOTRE_IP:3000/api`

Lancez l'application :
```bash
flutter run
```

## 📚 Documentation détaillée

- [Documentation Backend](./backend/README.md)
- [Documentation Frontend](./frontend/README.md)

## 🎯 Fonctionnalités principales

### Authentification

1. **Inscription**
   - Email et mot de passe (min 6 caractères)
   - Envoi automatique d'un code 2FA par email
   - Validation du code pour finaliser l'inscription

2. **Connexion**
   - Email et mot de passe
   - Envoi d'un code 2FA
   - Vérification du code pour obtenir le token JWT

3. **Déconnexion**
   - Suppression du token local
   - Retour à l'écran de connexion

### Gestion des tâches

1. **Création**
   - Titre obligatoire
   - Description optionnelle
   - Limite de 3 tâches actives (non complétées)

2. **Visualisation**
   - Liste de toutes les tâches
   - Affichage du nombre de tâches actives
   - Date de création formatée

3. **Modification**
   - Marquer comme complétée/non complétée
   - Modifier le titre et la description

4. **Suppression**
   - Confirmation avant suppression
   - Feedback visuel

## 🛠️ Technologies utilisées

### Backend
- Next.js 14
- TypeScript
- Prisma ORM
- PostgreSQL
- JWT
- bcryptjs
- nodemailer

### Frontend
- Flutter
- Dart
- Provider
- HTTP
- SharedPreferences
- Flutter OTP Text Field

## 📝 Choix techniques

### Backend
- **Next.js 14** : Framework moderne avec API Routes intégrées, parfait pour une API REST
- **Prisma** : ORM type-safe, facilite la gestion de la base de données
- **PostgreSQL** : Base de données relationnelle robuste et performante
- **JWT** : Authentification stateless, scalable

### Frontend
- **Flutter** : Développement multiplateforme (Android/iOS) avec une seule base de code
- **Provider** : Gestion d'état simple et efficace
- **SharedPreferences** : Stockage local pour les tokens et informations utilisateur

## 🔒 Sécurité

- Mots de passe hashés avec bcrypt (10 rounds)
- Tokens JWT avec expiration (7 jours)
- Codes OTP avec expiration (10 minutes)
- Validation des données côté serveur
- Protection CORS configurée

## 📱 Capture d'écran

(À ajouter après test de l'application)

## 🐛 Difficultés rencontrées et solutions

1. **Problème** : Envoi d'emails en développement
   - **Solution** : Affichage du code OTP dans la console en mode développement

2. **Problème** : Communication entre émulateur et backend
   - **Solution** : Utilisation de `10.0.2.2` pour Android Emulator au lieu de `localhost`

3. **Problème** : Gestion de la limite de 3 tâches
   - **Solution** : Comptage uniquement des tâches non complétées, permettre la complétion pour libérer des slots

## 🚧 Améliorations futures

- [ ] Support des notifications push
- [ ] Synchronisation hors ligne
- [ ] Authentification avec Google Authenticator (TOTP)
- [ ] Support SMS pour la 2FA
- [ ] Thèmes clair/sombre
- [ ] Filtres et recherche de tâches
- [ ] Dates d'échéance
- [ ] Catégories de tâches

## 📄 Licence

Ce projet est développé dans le cadre d'un projet académique.

## 👤 Auteur

Développé dans le cadre du projet TASKFLOW.

---

Pour toute question ou problème, consultez la documentation dans les dossiers `backend/README.md` et `frontend/README.md`.
