# 🎰 TRIPLE7CASINO.CA - CONFIGURATION SQLITE + MULTILINGUE

## 🔄 **CHANGEMENTS MAJEURS APPLIQUÉS**

### ✅ **1. Base de données SQLite (Hostinger)**
- ✅ Remplacement de MongoDB par SQLite
- ✅ Fichier `/backend/database.py` pour gestion SQLite
- ✅ Serveur `/backend/server_sqlite.py` optimisé Hostinger
- ✅ Tables: `winners`, `contact_messages`, `reservations`

### 🌍 **2. Système Multilingue**
- ✅ **Français par défaut** (langue principale)
- ✅ **Anglais disponible** via sélecteur
- ✅ Traductions complètes de tout le site
- ✅ Sélecteur de langue dans le header
- ✅ Sauvegarde préférence utilisateur

---

## 📂 **STRUCTURE FICHIERS MISE À JOUR**

### Backend SQLite
```
/backend/
├── server_sqlite.py        # Serveur principal (remplace server.py)
├── database.py             # Gestion SQLite + fonctions DB
├── requirements_sqlite.txt # Dépendances SQLite
└── .env.production        # Configuration Hostinger
```

### Frontend Multilingue  
```
/frontend/src/
├── i18n/
│   └── translations.js     # Toutes traductions FR/EN
├── context/
│   └── LanguageContext.js  # Contexte langue
└── components/
    └── LanguageSelector.jsx # Sélecteur FR/EN
```

---

## 🚀 **DÉPLOIEMENT HOSTINGER SQLITE**

### 1. Préparer SQLite Backend
```bash
# Copier les nouveaux fichiers backend
cp server_sqlite.py server.py  # Renommer pour Hostinger
cp requirements_sqlite.txt requirements.txt

# Configuration base de données
mkdir -p /home/username/database
chmod 755 /home/username/database
```

### 2. Configuration .env Hostinger
```env
# /backend/.env
DATABASE_PATH=/home/username/database/casino.db
FRONTEND_URL=https://triple7casino.ca
```

### 3. Initialisation Base SQLite
```bash
# Sur serveur Hostinger
cd /home/username/backend
python3 database.py  # Créer tables SQLite
```

### 4. Structure Tables SQLite
```sql
-- Winners table
CREATE TABLE winners (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    amount REAL NOT NULL, 
    game TEXT NOT NULL,
    date TEXT NOT NULL,
    photo TEXT,
    isActive BOOLEAN DEFAULT 1,
    createdAt TEXT DEFAULT CURRENT_TIMESTAMP
);

-- Contact Messages table  
CREATE TABLE contact_messages (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT,
    service TEXT,
    message TEXT NOT NULL,
    status TEXT DEFAULT 'new',
    createdAt TEXT DEFAULT CURRENT_TIMESTAMP
);

-- Reservations table
CREATE TABLE reservations (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT NOT NULL,
    service TEXT NOT NULL,
    partySize INTEGER,
    preferredDate TEXT,
    preferredTime TEXT,
    message TEXT,
    status TEXT DEFAULT 'pending',
    createdAt TEXT DEFAULT CURRENT_TIMESTAMP
);
```

---

## 🌍 **SYSTÈME MULTILINGUE**

### Configuration Active
- **Langue par défaut**: Français 🇫🇷
- **Langue secondaire**: Anglais 🇬🇧
- **Sélecteur**: Header (desktop) + menu mobile
- **Sauvegarde**: LocalStorage navigateur

### Sélecteur de Langue
```jsx
// Position: Header (coin supérieur droit)
[🌐 FR | EN]

// Mobile: Dans menu hamburger
// Sauvegarde automatique de la préférence
```

### Traductions Complètes
- ✅ Navigation (Accueil, Gagnants, Services, Contact)
- ✅ Hero section (titre, description, CTA)
- ✅ Section gagnants (tous textes)
- ✅ Services (titres, descriptions, caractéristiques)
- ✅ Formulaire contact (labels, messages)
- ✅ Footer (tous liens et textes)
- ✅ Interface admin (connexion, dashboard)

---

## 📊 **AVANTAGES SQLITE + MULTILINGUE**

### SQLite Benefits
- ✅ **Inclus avec Hostinger** (pas de coût externe)
- ✅ **Fichier unique** facile à sauvegarder
- ✅ **Performance excellente** pour site casino
- ✅ **Pas de configuration réseau**
- ✅ **Backup simple** (copie de fichier)

### Système Multilingue Benefits
- ✅ **Audience élargie** (francophones + anglophones)
- ✅ **SEO amélioré** (contenu bilingue)
- ✅ **Expérience utilisateur** personnalisée
- ✅ **Marché québécois** optimisé
- ✅ **Tourists welcome** (Oka est touristique)

---

## 🔧 **CONFIGURATION HOSTINGER**

### 1. Application Python Hostinger
```bash
# Panel Hostinger > Python App
Application root: /home/username/backend
Startup file: server.py  (server_sqlite.py renommé)
Python version: 3.9+
Domain: api.triple7casino.ca
```

### 2. Permissions SQLite
```bash
# SSH Hostinger
chmod 755 /home/username/database
chmod 644 /home/username/database/casino.db
chown username:username /home/username/database/casino.db
```

### 3. Variables d'environnement
```env
DATABASE_PATH=/home/username/database/casino.db
FRONTEND_URL=https://triple7casino.ca
DEBUG=False
```

---

## 🧪 **TESTS POST-DÉPLOIEMENT**

### Tests Database SQLite
```bash
# Tester connection SQLite
curl https://api.triple7casino.ca/api/
# → "Bienvenue à l'API Casino TRIPLE 7 - SQLite"

# Tester ajout contact
curl -X POST https://api.triple7casino.ca/api/contact \
  -H "Content-Type: application/json" \
  -d '{"name":"Test","email":"test@test.com","message":"Test SQLite"}'

# Tester gagnants
curl https://api.triple7casino.ca/api/winners
```

### Tests Multilingue
- [ ] https://triple7casino.ca → Français par défaut
- [ ] Clic sélecteur EN → Interface anglaise  
- [ ] Clic sélecteur FR → Retour français
- [ ] Refresh page → Langue sauvegardée
- [ ] Mobile → Sélecteur dans menu

---

## 📱 **FONCTIONNALITÉS MULTILINGUE**

### Français (Défaut)
- Navigation: "Accueil, Gagnants, Services, Contact"
- Hero: "Découvrez l'expérience ultime du jeu..."
- CTA: "Découvrir Nos Services", "Réserver Une Table"
- Footer: "Fait avec ❤️ à Oka, Québec"

### Anglais (Sélectable) 
- Navigation: "Home, Winners, Services, Contact"
- Hero: "Discover the ultimate gaming experience..."
- CTA: "Discover Our Services", "Reserve A Table"  
- Footer: "Made with ❤️ in Oka, Quebec"

### Dynamique
- Changement instantané sans rechargement
- Sauvegarde préférence utilisateur
- Fallback français si traduction manquante

---

## 🎯 **RÉSUMÉ FINAL**

### ✅ **Livré - Triple7Casino.ca**
- **Backend**: SQLite Hostinger-ready
- **Frontend**: Bilingue FR/EN complet
- **Base données**: Fichier unique, portable
- **Langues**: Français principal, anglais optionnel
- **Administration**: Interface multilingue
- **Performance**: Optimisé Hostinger

### 🚀 **Prêt Déploiement**
1. **Upload backend** avec server_sqlite.py
2. **Upload frontend** avec traductions
3. **Initialiser SQLite** sur serveur
4. **Tester langues** FR ↔ EN
5. **Vérifier admin** multilingue

**Votre casino bilingue est prêt pour triple7casino.ca!** 🎰🌍✨