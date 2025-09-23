# 🚀 Guide de déploiement sur Hostinger - Casino TRIPLE 7

## 📋 Vue d'ensemble

Votre site Casino TRIPLE 7 est maintenant prêt pour le déploiement sur Hostinger. Ce guide vous explique comment héberger et gérer votre site.

## 🎯 Interface d'Administration

### Accès Admin
- **URL**: `votre-domaine.com/admin`
- **Identifiants par défaut**:
  - Utilisateur: `admin`
  - Mot de passe: `casino2024`

### Fonctionnalités Admin
✅ **Gestion des Gagnants**
- Ajouter de nouveaux gagnants
- Voir la liste complète des gagnants
- Statistiques en temps réel

✅ **Messages de Contact**
- Voir tous les messages reçus
- Statut des messages (nouveau/traité)
- Informations complètes des clients

✅ **Réservations**
- Gestion des réservations
- Détails des demandes
- Suivi des statuts

## 🏗️ Déploiement sur Hostinger

### Étape 1: Préparation des fichiers

1. **Frontend (React)**
   ```bash
   cd /app/frontend
   npm run build
   ```
   
2. **Backend (FastAPI)**
   - Fichiers dans `/app/backend/`
   - `server.py` principal
   - `requirements.txt` pour les dépendances

### Étape 2: Configuration Hostinger

#### A. Hébergement Frontend
1. **Télécharger le dossier `build`** vers le répertoire `public_html`
2. **Configurer les redirections** dans `.htaccess`:
   ```apache
   RewriteEngine On
   RewriteBase /
   
   # Handle Angular and React Routes
   RewriteCond %{REQUEST_FILENAME} !-f
   RewriteCond %{REQUEST_FILENAME} !-d
   RewriteRule . /index.html [L]
   
   # API redirect to backend
   RewriteRule ^api/(.*)$ https://votre-backend-url.com/api/$1 [P,L]
   ```

#### B. Hébergement Backend
1. **Utiliser le VPS Python de Hostinger**
2. **Installer les dépendances**:
   ```bash
   pip install -r requirements.txt
   ```
3. **Configuration WSGI** (`wsgi.py`):
   ```python
   from server import app
   
   if __name__ == "__main__":
       app.run()
   ```

### Étape 3: Base de données

#### Option 1: MongoDB Atlas (Recommandé)
1. Créer un compte gratuit sur [MongoDB Atlas](https://cloud.mongodb.com)
2. Créer un cluster gratuit
3. Obtenir la connection string
4. Modifier le fichier `.env` backend:
   ```
   MONGO_URL=mongodb+srv://username:password@cluster.mongodb.net/casino_triple7
   DB_NAME=casino_triple7
   ```

#### Option 2: Base de données Hostinger
Si Hostinger propose MongoDB, utiliser leur service interne.

### Étape 4: Variables d'environnement

#### Frontend `.env`
```
REACT_APP_BACKEND_URL=https://votre-backend-url.com
```

#### Backend `.env`
```
MONGO_URL=mongodb+srv://username:password@cluster.mongodb.net/casino_triple7
DB_NAME=casino_triple7
```

## 🔧 Configuration avancée

### Sécurité Admin
Pour changer les identifiants admin, modifiez dans `AdminLogin.jsx`:
```javascript
// Ligne 20-25
if (credentials.username === 'VOTRE_NOUVEAU_USERNAME' && 
    credentials.password === 'VOTRE_NOUVEAU_PASSWORD') {
```

### Personnalisation
- **Logo**: Remplacer l'URL dans `Header.jsx` et `Hero.jsx`
- **Coordonnées**: Modifier `mockData.js`
- **Google Maps**: Intégrer la vraie API dans `Contact.jsx`

## 📱 Gestion quotidienne

### Ajouter un gagnant
1. Aller sur `/admin`
2. Se connecter avec les identifiants
3. Onglet "Gagnants" → "Ajouter un nouveau gagnant"
4. Remplir les informations:
   - Nom du gagnant
   - Montant gagné
   - Jeu
   - Date
   - Photo (optionnel)

### Gérer les messages
1. Onglet "Messages"
2. Voir tous les messages de contact reçus
3. Informations clients complètes

### Suivre les réservations
1. Onglet "Réservations"
2. Détails des demandes de réservation
3. Coordonnées des clients

## 🛠️ Support technique

### Problèmes courants

**1. Site ne se charge pas**
- Vérifier que tous les fichiers sont dans `public_html`
- Vérifier la configuration `.htaccess`

**2. Admin ne fonctionne pas**
- Vérifier que le backend est accessible
- Contrôler les URLs dans les variables d'environnement

**3. Gagnants ne s'affichent pas**
- Vérifier la connexion à la base de données
- Contrôler les logs du backend

### Commandes utiles

```bash
# Redémarrer le backend
sudo systemctl restart your-app

# Voir les logs
tail -f /var/log/your-app.log

# Tester la base de données
mongo "votre-connection-string"
```

## 🎯 Prochaines améliorations

### Fonctionnalités à ajouter
- Authentification plus robuste (JWT)
- Gestion des utilisateurs multiples
- Statistiques avancées
- Notification email automatique
- Upload d'images pour les gagnants

### Performance
- Cache Redis
- CDN pour les images
- Optimisation des requêtes

---

**Support**: En cas de problème, contactez le support Hostinger ou consultez leur documentation Python/Node.js selon votre configuration.

**Sécurité**: N'oubliez pas de changer les mots de passe par défaut et d'activer le SSL sur votre domaine.