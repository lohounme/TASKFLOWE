# 🚀 Guide de Démarrage Rapide - TASKFLOW

Ce guide vous aidera à démarrer rapidement avec le projet TASKFLOW.

## ⚡ Démarrage en 5 minutes

### Étape 1 : Préparer le Backend

1. **Aller dans le dossier backend** :
```bash
cd Andoche/backend
```

2. **Installer les dépendances** :
```bash
npm install
```

3. **Créer le fichier .env** :
Copiez le contenu de `ENV_EXAMPLE` dans un nouveau fichier `.env` :
```bash
cp ENV_EXAMPLE .env
```
Puis modifiez les valeurs selon votre configuration (base de données PostgreSQL, email, etc.)

4. **Configurer la base de données** :
```bash
# Générer le client Prisma
npm run prisma:generate

# Créer la base de données et les tables
npm run prisma:migrate
```

5. **Démarrer le serveur** :
```bash
npm run dev
```

Le backend devrait démarrer sur `http://localhost:3000`

### Étape 2 : Préparer le Frontend

1. **Ouvrir un nouveau terminal et aller dans le dossier frontend** :
```bash
cd Andoche/frontend
```

2. **Installer les dépendances Flutter** :
```bash
flutter pub get
```

3. **Configurer l'URL de l'API** :
Ouvrez `lib/utils/constants.dart` et modifiez `baseUrl` :
- **Android Emulator** : `http://10.0.2.2:3000/api`
- **iOS Simulator** : `http://localhost:3000/api`
- **Appareil physique** : `http://VOTRE_IP_LOCALE:3000/api`

4. **Lancer l'application** :
```bash
flutter run
```

## 🔧 Configuration de la Base de Données PostgreSQL

Si PostgreSQL n'est pas installé :

**Ubuntu/Debian** :
```bash
sudo apt update
sudo apt install postgresql postgresql-contrib
sudo systemctl start postgresql
```

**macOS** :
```bash
brew install postgresql
brew services start postgresql
```

**Créer la base de données** :
```bash
sudo -u postgres psql
CREATE DATABASE taskflow;
CREATE USER taskflow_user WITH PASSWORD 'votre_mot_de_passe';
GRANT ALL PRIVILEGES ON DATABASE taskflow TO taskflow_user;
\q
```

Mettez à jour votre `DATABASE_URL` dans le fichier `.env` :
```
DATABASE_URL="postgresql://taskflow_user:votre_mot_de_passe@localhost:5432/taskflow?schema=public"
```

## 📧 Configuration Email (pour la 2FA)

### Gmail

1. Allez dans votre compte Google > **Sécurité**
2. Activez l'**Authentification à deux facteurs**
3. Créez un **Mot de passe d'application** :
   - Sécurité > Authentification à deux facteurs
   - En bas de la page : Mots de passe des applications
   - Créez un nouveau mot de passe pour "Mail"
   - Utilisez ce mot de passe dans votre `.env` comme `EMAIL_PASSWORD`

4. Mettez à jour votre `.env` :
```env
EMAIL_USER="votre-email@gmail.com"
EMAIL_PASSWORD="le-mot-de-passe-d-application"
EMAIL_FROM="votre-email@gmail.com"
```

## 🧪 Tester l'Application

### 1. Inscription

1. Lancez l'application Flutter
2. Cliquez sur "S'inscrire"
3. Entrez un email et un mot de passe (min 6 caractères)
4. Un code 2FA sera envoyé à votre email (ou affiché dans la console du backend)
5. Entrez le code pour finaliser l'inscription

### 2. Connexion

1. Utilisez l'email et le mot de passe créés
2. Entrez le code 2FA reçu par email
3. Vous serez redirigé vers l'écran principal

### 3. Gestion des Tâches

1. Cliquez sur le bouton "+" pour ajouter une tâche
2. Ajoutez un titre (description optionnelle)
3. Vous pouvez ajouter jusqu'à 3 tâches actives
4. Cochez/décochez pour marquer comme complétée
5. Cliquez sur l'icône de suppression pour supprimer une tâche

## 🐛 Problèmes Courants

### Le backend ne démarre pas

- Vérifiez que PostgreSQL est en cours d'exécution
- Vérifiez que le fichier `.env` existe et est correctement configuré
- Vérifiez que le port 3000 n'est pas déjà utilisé

### Erreur de connexion dans Flutter

- Vérifiez que le backend est en cours d'exécution (`http://localhost:3000`)
- Vérifiez l'URL dans `constants.dart` (différente selon l'émulateur/appareil)
- Pour un appareil physique, assurez-vous que votre téléphone et votre ordinateur sont sur le même réseau WiFi

### Erreur "Non authentifié"

- Le token JWT a peut-être expiré (7 jours)
- Reconnectez-vous pour obtenir un nouveau token

### L'email 2FA n'arrive pas

- Vérifiez les logs du backend (le code peut être affiché dans la console en mode dev)
- Vérifiez la configuration email dans `.env`
- Vérifiez les spams/courrier indésirable

## 📚 Documentation Complète

Pour plus de détails, consultez :
- [README principal](./README.md)
- [Documentation Backend](./backend/README.md)
- [Documentation Frontend](./frontend/README.md)

## ✅ Checklist de Démarrage

- [ ] PostgreSQL installé et en cours d'exécution
- [ ] Base de données `taskflow` créée
- [ ] Fichier `.env` configuré dans `backend/`
- [ ] Dépendances backend installées (`npm install`)
- [ ] Migrations Prisma exécutées (`npm run prisma:migrate`)
- [ ] Backend démarré (`npm run dev`)
- [ ] Flutter installé et configuré
- [ ] Dépendances Flutter installées (`flutter pub get`)
- [ ] URL API configurée dans `constants.dart`
- [ ] Application Flutter lancée (`flutter run`)

---

Bon développement ! 🎉
