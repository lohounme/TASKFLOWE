# TASKFLOW Mobile App

Application mobile Flutter pour la gestion de tâches avec authentification 2FA.

## Technologies utilisées

- **Flutter** - Framework de développement mobile
- **Dart** - Langage de programmation
- **Provider** - Gestion d'état
- **HTTP** - Requêtes API
- **Shared Preferences** - Stockage local
- **Flutter OTP Text Field** - Champ de saisie pour codes 2FA

## Prérequis

- Flutter SDK 3.0+
- Android Studio ou Xcode (pour les émulateurs)
- Un émulateur/simulateur ou un appareil physique

## Installation

1. Installer Flutter si ce n'est pas déjà fait : [Flutter Installation Guide](https://docs.flutter.dev/get-started/install)

2. Vérifier l'installation :
```bash
flutter doctor
```

3. Installer les dépendances :
```bash
flutter pub get
```

4. Configurer l'URL de l'API :
   
   Ouvrez `lib/utils/constants.dart` et modifiez `baseUrl` selon votre configuration :
   - **Android Emulator** : `http://10.0.2.2:3000/api`
   - **iOS Simulator** : `http://localhost:3000/api`
   - **Appareil physique** : `http://VOTRE_IP_LOCALE:3000/api` (ex: `http://192.168.1.100:3000/api`)
   
   Pour trouver votre IP locale :
   - Linux/Mac : `ifconfig` ou `ip addr`
   - Windows : `ipconfig`

## Démarrage

```bash
# Voir les appareils disponibles
flutter devices

# Lancer l'application
flutter run

# Lancer en mode release
flutter run --release
```

## Structure du projet

```
lib/
├── main.dart                 # Point d'entrée de l'application
├── models/
│   ├── user.dart            # Modèle utilisateur
│   └── task.dart            # Modèle tâche
├── screens/
│   ├── login_screen.dart    # Écran de connexion
│   ├── register_screen.dart # Écran d'inscription
│   ├── verify_2fa_screen.dart # Écran vérification 2FA
│   └── home_screen.dart     # Écran principal (liste des tâches)
├── services/
│   ├── auth_service.dart    # Service d'authentification
│   └── task_service.dart    # Service de gestion des tâches
├── widgets/
│   ├── custom_button.dart   # Bouton personnalisé
│   └── task_card.dart       # Carte de tâche
└── utils/
    └── constants.dart       # Constantes de l'application
```

## Fonctionnalités

- ✅ Inscription avec validation
- ✅ Connexion sécurisée
- ✅ Authentification 2FA par email
- ✅ Liste des tâches
- ✅ Ajout de tâche (max 3 actives)
- ✅ Modification de tâche (compléter/décompléter)
- ✅ Suppression de tâche
- ✅ Interface responsive
- ✅ Gestion des erreurs
- ✅ Feedback visuel

## Configuration

### URL de l'API

Modifiez `lib/utils/constants.dart` :

```dart
static const String baseUrl = 'http://VOTRE_URL/api';
```

### Build pour Android

```bash
flutter build apk
```

### Build pour iOS

```bash
flutter build ios
```

## Dépannage

### Erreur de connexion réseau

- Vérifiez que le backend est en cours d'exécution
- Vérifiez l'URL dans `constants.dart`
- Pour Android Emulator, utilisez `10.0.2.2` au lieu de `localhost`
- Pour un appareil physique, utilisez l'IP locale de votre machine

### Erreur "Non authentifié"

- Vérifiez que le token est bien stocké dans SharedPreferences
- Le token peut avoir expiré, reconnectez-vous

### Erreur lors de l'installation des packages

```bash
flutter clean
flutter pub get
```
