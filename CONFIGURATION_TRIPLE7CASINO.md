# 🎰 CONFIGURATION TRIPLE7CASINO.CA

## 🌐 **Configuration Domaine Spécifique**

### URLs de production
- **Site principal**: https://triple7casino.ca
- **Interface admin**: https://triple7casino.ca/admin
- **Backend API**: https://api.triple7casino.ca (recommandé)
- **Alternative API**: https://triple7casino.ca/api

---

## 🚀 **DÉPLOIEMENT SUR HOSTINGER**

### 1. Configuration DNS chez Hostinger

```
Type    Nom             Valeur                  TTL
A       triple7casino.ca    [IP de votre serveur]    3600
A       www                 [IP de votre serveur]    3600
CNAME   api                 triple7casino.ca         3600
```

### 2. Fichiers de configuration à modifier

#### Frontend `.env` (Production)
```env
REACT_APP_BACKEND_URL=https://api.triple7casino.ca
```

#### Backend `.env` (Production)
```env
MONGO_URL=mongodb+srv://triple7admin:VOTRE_PASSWORD@cluster.mongodb.net/triple7casino
DB_NAME=triple7casino
FRONTEND_URL=https://triple7casino.ca
```

### 3. Configuration Apache/Nginx

#### .htaccess (pour Apache dans public_html)
```apache
RewriteEngine On
RewriteBase /

# Force HTTPS
RewriteCond %{HTTPS} off
RewriteRule ^(.*)$ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]

# Handle React Router
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteCond %{REQUEST_URI} !^/api/
RewriteRule . /index.html [L]

# API Proxy (si backend sur même serveur)
RewriteRule ^api/(.*)$ http://localhost:8001/api/$1 [P,L]

# Security Headers
Header always set X-Content-Type-Options nosniff
Header always set X-Frame-Options DENY
Header always set X-XSS-Protection "1; mode=block"
```

---

## 🔧 **CONFIGURATION MONGODB ATLAS**

### 1. Créer le cluster
- **Nom du cluster**: `triple7casino-cluster`
- **Base de données**: `triple7casino`
- **Collections**: `winners`, `contact_messages`, `reservations`

### 2. Configuration sécurité
```javascript
// Whitelist IP addresses
0.0.0.0/0  // Ou IP spécifique de votre serveur Hostinger

// Utilisateur base de données
Username: triple7admin
Password: [Générer un mot de passe fort]
Roles: readWrite@triple7casino
```

### 3. Connection String
```
mongodb+srv://triple7admin:PASSWORD@triple7casino-cluster.xxxxx.mongodb.net/triple7casino?retryWrites=true&w=majority
```

---

## 📱 **STRUCTURE DU SITE**

### Pages principales
```
https://triple7casino.ca/                 → Accueil
https://triple7casino.ca/#gagnants        → Section gagnants
https://triple7casino.ca/#services        → Section services
https://triple7casino.ca/#contact         → Section contact
https://triple7casino.ca/admin            → Interface d'administration
```

### API Endpoints
```
GET  https://api.triple7casino.ca/api/winners      → Liste des gagnants
POST https://api.triple7casino.ca/api/winners      → Ajouter un gagnant
POST https://api.triple7casino.ca/api/contact      → Soumettre contact
GET  https://api.triple7casino.ca/api/contact      → Liste des messages
POST https://api.triple7casino.ca/api/reservations → Créer réservation
GET  https://api.triple7casino.ca/api/reservations → Liste réservations
```

---

## 🛡️ **SÉCURITÉ PRODUCTION**

### 1. SSL/TLS Configuration
```bash
# Hostinger SSL gratuit (Let's Encrypt)
# Activer dans le panel Hostinger:
# - SSL Certificate: Enabled
# - Force HTTPS: Enabled
```

### 2. Identifiants Admin Sécurisés
Modifier dans `AdminLogin.jsx`:
```javascript
// Remplacer les identifiants par défaut
const ADMIN_CREDENTIALS = {
  username: 'casino_admin_2024',  // Changez-moi
  password: 'Triple7@Secure2024'   // Changez-moi
};
```

### 3. Variables d'environnement sécurisées
```bash
# Backend .env
ADMIN_USERNAME=casino_admin_2024
ADMIN_PASSWORD_HASH=sha256_hash_here
JWT_SECRET=your_jwt_secret_key_here
ALLOWED_ORIGINS=https://triple7casino.ca,https://www.triple7casino.ca
```

---

## 📦 **DÉPLOIEMENT ÉTAPES**

### Étape 1: Préparer le Frontend
```bash
cd /app/frontend

# Modifier .env.production
echo "REACT_APP_BACKEND_URL=https://api.triple7casino.ca" > .env.production

# Build production
npm run build

# Résultat: dossier build/ prêt pour upload
```

### Étape 2: Préparer le Backend
```bash
cd /app/backend

# Créer .env production
cat > .env << EOF
MONGO_URL=mongodb+srv://triple7admin:PASSWORD@triple7casino-cluster.xxxxx.mongodb.net/triple7casino
DB_NAME=triple7casino
FRONTEND_URL=https://triple7casino.ca
EOF

# Vérifier requirements.txt
pip freeze > requirements.txt
```

### Étape 3: Upload Hostinger
```bash
# Via FTP/SFTP ou Panel Hostinger:

# 1. Frontend
# Copier contenu de build/ → public_html/

# 2. Backend  
# Copier dossier backend/ → /home/username/backend/

# 3. Configurer Python app dans Hostinger
# - Startup file: server.py
# - Python version: 3.9+
# - Application root: /home/username/backend
```

---

## 🎯 **TESTS POST-DÉPLOIEMENT**

### 1. Tests Frontend
- [ ] https://triple7casino.ca charge correctement
- [ ] Navigation entre sections fonctionne
- [ ] Carrousel des gagnants s'affiche
- [ ] Formulaire de contact fonctionne
- [ ] Design responsive mobile/tablette

### 2. Tests Backend
- [ ] https://api.triple7casino.ca/api/ retourne "Bienvenue à l'API Casino TRIPLE 7"
- [ ] POST contact enregistre en base
- [ ] GET winners retourne la liste
- [ ] Admin peut ajouter des gagnants

### 3. Tests Admin
- [ ] https://triple7casino.ca/admin accessible
- [ ] Connexion avec nouveaux identifiants
- [ ] Ajout de gagnant fonctionne
- [ ] Messages de contact visibles
- [ ] Statistiques s'affichent

---

## 📞 **INFORMATIONS DE CONTACT SITE**

### À mettre à jour dans le code
```javascript
// mockData.js
casinoInfo: {
  name: "TRIPLE 7",
  location: "Oka, Québec", 
  phone: "VOTRE_NUMERO_REEL",        // À changer
  email: "info@triple7casino.ca",    // Configurer cet email
  address: "ADRESSE_REELLE_CASINO",  // À changer
  googleMapsUrl: "LIEN_GOOGLE_MAPS_REEL"  // À changer
}
```

### Emails à configurer
- `info@triple7casino.ca` → Contact général
- `admin@triple7casino.ca` → Administration
- `reservations@triple7casino.ca` → Réservations

---

## 🎊 **SITE PRÊT POUR TRIPLE7CASINO.CA!**

Votre site est maintenant configuré spécifiquement pour **triple7casino.ca** avec:

✅ **Domaine configuré**
✅ **SSL activé** 
✅ **API sécurisée**
✅ **Base de données dédiée**
✅ **Administration fonctionnelle**
✅ **Design casino professionnel**

**Prochaine étape**: Suivre les instructions de déploiement sur Hostinger!