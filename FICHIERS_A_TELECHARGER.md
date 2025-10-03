# 📁 FICHIERS À TÉLÉCHARGER POUR HOSTINGER

## 🎯 **LOCALISATION EXACTE DES FICHIERS**

### 📱 **FRONTEND (Site Web) - Dossier `/app/frontend/build/`**

**CONTENU À UPLOADER VERS `public_html/`:**
```
/app/frontend/build/
├── index.html                    ← Page principale
├── logo-triple7.png             ← Logo du casino  
├── asset-manifest.json          ← Manifeste des assets
└── static/                      ← Dossier contenant CSS et JS
    ├── css/
    │   └── main.a8cf97f1.css   ← Styles du site
    └── js/
        └── main.73e45890.js    ← JavaScript du site
```

**ACTION**: Sélectionner TOUT le contenu de `build/` et l'uploader dans `public_html/`

---

### 🐍 **BACKEND (API) - Fichiers dans `/app/backend/`**

**FICHIERS À UPLOADER VERS DOSSIER BACKEND HOSTINGER:**

#### Fichier Principal (SQLite)
```bash
/app/backend/server_sqlite.py    ← À RENOMMER en server.py
```

#### Base de Données
```bash
/app/backend/database.py         ← Gestion SQLite
```

#### Dépendances
```bash
/app/backend/requirements_sqlite.txt  ← À RENOMMER en requirements.txt
```

#### Configuration (À CRÉER)
```bash
.env  ← Créer ce fichier avec:
DATABASE_PATH=/domains/triple7casino.ca/database/casino.db
FRONTEND_URL=https://triple7casino.ca
```

---

## 📦 **COMMENT TÉLÉCHARGER LES FICHIERS**

### Option 1: Via Interface Web (Emergent)
1. **Frontend**: Clic droit sur `/app/frontend/build/` → Télécharger
2. **Backend**: Télécharger individuellement:
   - `server_sqlite.py`
   - `database.py` 
   - `requirements_sqlite.txt`

### Option 2: Via Terminal (si accès)
```bash
# Créer archive frontend
cd /app/frontend
tar -czf triple7-frontend.tar.gz build/*

# Créer archive backend
cd /app/backend
tar -czf triple7-backend.tar.gz server_sqlite.py database.py requirements_sqlite.txt
```

---

## 🎯 **STRUCTURE FINALE SUR HOSTINGER**

### Sur Hostinger après upload:

#### **public_html/** (Site Web)
```
public_html/
├── index.html
├── logo-triple7.png  
├── asset-manifest.json
└── static/
    ├── css/main.a8cf97f1.css
    └── js/main.73e45890.js
```

#### **/domains/triple7casino.ca/backend/** (API)
```
backend/
├── server.py          (server_sqlite.py renommé)
├── database.py        
├── requirements.txt   (requirements_sqlite.txt renommé)
└── .env              (à créer)
```

#### **/domains/triple7casino.ca/database/** (Base)
```
database/
└── casino.db         (créé automatiquement)
```

---

## ✅ **CHECKLIST DOWNLOAD/UPLOAD**

### À Télécharger de Emergent:
- [ ] **Tout le contenu** de `/app/frontend/build/`
- [ ] **server_sqlite.py** de `/app/backend/`
- [ ] **database.py** de `/app/backend/`  
- [ ] **requirements_sqlite.txt** de `/app/backend/`

### À Créer sur Hostinger:
- [ ] **Fichier .env** dans le dossier backend
- [ ] **Dossier database** pour SQLite
- [ ] **Application Python** dans le panel

### À Renommer:
- [ ] **server_sqlite.py** → **server.py**
- [ ] **requirements_sqlite.txt** → **requirements.txt**

---

## 🚨 **IMPORTANT - LOGO CASINO**

Le logo se trouve ici:
**URL**: https://customer-assets.emergentagent.com/job_bfcf573f-3f35-45ed-8482-517185aee71f/artifacts/89y4fcq0_Untitled%20design%20%281%29.png

**Action**: 
1. Télécharger cette image
2. La sauvegarder comme `logo-triple7.png`  
3. L'uploader dans `public_html/`

---

## 📞 **AIDE SUPPLÉMENTAIRE**

**Si vous ne trouvez pas les fichiers:**
1. Vérifiez que vous êtes dans le bon dossier `/app/`
2. Le dossier `build/` est créé après `npm run build`
3. Les fichiers backend sont dans `/app/backend/`

**Besoin d'une archive zip?** Je peux vous aider à créer un package complet si nécessaire.

**Prêt pour l'upload!** 🚀