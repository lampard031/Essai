# 🚀 DÉPLOIEMENT TRIPLE7CASINO.CA - ÉTAPES HOSTINGER

## ⚡ **GUIDE RAPIDE - DÉPLOIEMENT MAINTENANT**

### 🎯 **CE QUE VOUS ALLEZ FAIRE**
1. **Préparer les fichiers** (5 min)
2. **Créer base SQLite** sur Hostinger (5 min) 
3. **Upload frontend** vers public_html (10 min)
4. **Upload backend** Python app (10 min)
5. **Tester le site** (5 min)

**Total: ~35 minutes** ⏱️

---

## 📦 **ÉTAPE 1: PRÉPARER LES FICHIERS**

### A. Build Frontend
```bash
# Dans le dossier /app/frontend
npm run build
```
→ **Résultat**: Dossier `build/` créé avec tous les fichiers du site

### B. Préparer Backend SQLite
```bash
# Copier les bons fichiers
cp /app/backend/server_sqlite.py /app/backend/server.py
cp /app/backend/requirements_sqlite.txt /app/backend/requirements.txt
```

### C. Télécharger le logo
**Télécharger cette image** et la sauvegarder comme `logo-triple7.png`:
https://customer-assets.emergentagent.com/job_bfcf573f-3f35-45ed-8482-517185aee71f/artifacts/89y4fcq0_Untitled%20design%20%281%29.png

---

## 🌐 **ÉTAPE 2: HOSTINGER - CONFIGURATION**

### A. Panneau Hostinger
1. **Connectez-vous** à votre panneau Hostinger
2. **Sélectionnez** votre domaine triple7casino.ca
3. **Vérifiez** que le SSL est activé (cadenas vert)

### B. Gestionnaire de Fichiers
1. **Ouvrez** "File Manager" 
2. **Naviguez** vers `public_html/`
3. **Supprimez** les fichiers par défaut si présents

---

## 📁 **ÉTAPE 3: UPLOAD FRONTEND**

### A. Upload Site Web
1. **Sélectionnez tout** dans le dossier `build/`
2. **Glissez-déposez** dans `public_html/`
3. **Résultat**: 
```
public_html/
├── index.html
├── static/
│   ├── css/
│   └── js/
├── logo-triple7.png  ← Ajoutez votre logo ici
└── .htaccess
```

### B. Upload Logo
1. **Uploadez** `logo-triple7.png` dans `public_html/`
2. **Vérifiez** que le fichier est bien présent

---

## 🐍 **ÉTAPE 4: CRÉER APPLICATION PYTHON**

### A. Python App Manager
1. **Aller** dans "Python" ou "Python App" 
2. **Créer nouvelle application**:
   - **Nom**: casino-api
   - **Version Python**: 3.9+
   - **Domain/Subdomain**: api.triple7casino.ca
   - **Application root**: `/domains/triple7casino.ca/backend`

### B. Upload Backend
1. **Créez** le dossier `/domains/triple7casino.ca/backend/`
2. **Uploadez** tous les fichiers backend:
```
backend/
├── server.py (version SQLite)
├── database.py
├── requirements.txt (version SQLite)
└── .env
```

### C. Configuration .env
**Créez** le fichier `.env` dans backend/:
```env
DATABASE_PATH=/domains/triple7casino.ca/database/casino.db
FRONTEND_URL=https://triple7casino.ca
```

---

## 🗄️ **ÉTAPE 5: INITIALISER SQLITE**

### A. Créer Dossier Database
```bash
# Via File Manager ou SSH
mkdir /domains/triple7casino.ca/database/
chmod 755 /domains/triple7casino.ca/database/
```

### B. Terminal/SSH Hostinger
1. **Ouvrez** le terminal SSH
2. **Naviguez** vers backend:
```bash
cd /domains/triple7casino.ca/backend/
python3 database.py
```
3. **Vérifiez**: Le fichier `casino.db` est créé

### C. Installer Dépendances
```bash
pip install -r requirements.txt
```

---

## ✅ **ÉTAPE 6: TESTS DE VALIDATION**

### A. Test Site Principal
1. **Ouvrez**: https://triple7casino.ca
2. **Vérifiez**:
   - [x] Site se charge correctement
   - [x] Logo TRIPLE 7 visible
   - [x] Navigation fonctionne
   - [x] Sélecteur FR/EN marche
   - [x] Carrousel des gagnants tourne

### B. Test Interface Admin  
1. **Ouvrez**: https://triple7casino.ca/admin
2. **Connectez-vous**: admin / casino2024
3. **Vérifiez**:
   - [x] Connexion réussie
   - [x] Dashboard s'affiche
   - [x] Peut ajouter un gagnant
   - [x] Onglets Messages/Réservations

### C. Test API Backend
1. **Testez**: https://api.triple7casino.ca/api/
2. **Résultat attendu**: 
```json
{"message": "Bienvenue à l'API Casino TRIPLE 7 - SQLite"}
```

### D. Test Formulaire Contact
1. **Remplissez** le formulaire de contact
2. **Soumettez** un message test
3. **Vérifiez** dans l'admin que le message arrive

---

## 🛠️ **DÉPANNAGE RAPIDE**

### Problème: Site ne se charge pas
```bash
# Vérifier les permissions
chmod 644 /domains/triple7casino.ca/public_html/index.html
chmod 755 /domains/triple7casino.ca/public_html/
```

### Problème: API ne répond pas
```bash
# Vérifier le serveur Python
# Dans le panneau Python App → Restart
```

### Problème: Base de données erreur
```bash
# Réinitialiser SQLite
cd /domains/triple7casino.ca/backend/
python3 database.py
chmod 664 /domains/triple7casino.ca/database/casino.db
```

---

## 🎊 **SUCCÈS - CASINO EN LIGNE!**

### ✅ **Si tout fonctionne**:
- 🎰 **Site**: https://triple7casino.ca
- 🛠️ **Admin**: https://triple7casino.ca/admin  
- 🔧 **API**: https://api.triple7casino.ca/api/

### 🎯 **Prochaines actions**:
1. **Changer** les identifiants admin (admin/casino2024)
2. **Ajouter** de vrais gagnants via l'interface
3. **Tester** le formulaire de contact
4. **Backup** le fichier `casino.db` régulièrement

**FÉLICITATIONS! Votre casino Triple7 est maintenant en ligne!** 🎉✨

---

## 📞 **BESOIN D'AIDE?**

Si vous rencontrez un problème:
1. **Vérifiez** les étapes une par une
2. **Consultez** les logs d'erreur Hostinger  
3. **Testez** chaque composant individuellement

**Votre casino virtuel accueille maintenant ses premiers visiteurs!** 🎰🍀