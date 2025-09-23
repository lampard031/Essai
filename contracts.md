# Casino TRIPLE 7 - API Contracts

## Vue d'ensemble
Ce document définit les contrats API entre le frontend et backend pour le site du Casino TRIPLE 7.

## Données mockées à remplacer
- `mockData.weeklyWinners` - Gagnants de la semaine
- `mockData.services` - Services du casino (statiques, peuvent rester en frontend)
- Formulaire de contact - Actuellement simulation, à connecter au backend
- Messages de réservation - À persister en base de données

## Models MongoDB

### 1. Contact Messages
```javascript
{
  _id: ObjectId,
  name: String (required),
  email: String (required),
  phone: String (optional),
  service: String (optional),
  message: String (required),
  createdAt: Date,
  status: String (default: "new") // "new", "processed", "responded"
}
```

### 2. Weekly Winners
```javascript
{
  _id: ObjectId,
  name: String (required),
  amount: Number (required),
  game: String (required),
  date: Date (required),
  photo: String (URL),
  isActive: Boolean (default: true),
  createdAt: Date
}
```

### 3. Reservations
```javascript
{
  _id: ObjectId,
  name: String (required),
  email: String (required),
  phone: String (required),
  service: String (required),
  partySize: Number (optional),
  preferredDate: Date (optional),
  preferredTime: String (optional),
  message: String (optional),
  status: String (default: "pending"), // "pending", "confirmed", "cancelled"
  createdAt: Date
}
```

## API Endpoints

### Contact Messages
- **POST /api/contact** - Soumettre un message de contact
  - Body: { name, email, phone?, service?, message }
  - Response: { success: true, message: "Message envoyé avec succès" }

- **GET /api/contact** - Récupérer tous les messages (admin)
  - Response: { messages: [...] }

### Weekly Winners
- **GET /api/winners** - Récupérer les gagnants actifs
  - Response: { winners: [...] }

- **POST /api/winners** - Ajouter un nouveau gagnant (admin)
  - Body: { name, amount, game, date, photo? }
  - Response: { success: true, winner: {...} }

### Reservations
- **POST /api/reservations** - Créer une réservation
  - Body: { name, email, phone, service, partySize?, preferredDate?, preferredTime?, message? }
  - Response: { success: true, reservation: {...} }

- **GET /api/reservations** - Récupérer les réservations (admin)
  - Response: { reservations: [...] }

## Intégration Frontend-Backend

### 1. Contact Form (Contact.jsx)
- Remplacer la simulation par un appel POST /api/contact
- Gérer les états de loading et success/error
- Validation côté client et serveur

### 2. Winners Carousel (WinnersCarousel.jsx)
- Remplacer mockData.weeklyWinners par un appel GET /api/winners
- Gérer le loading state pendant le fetch
- Fallback vers données mock si API échoue

### 3. Services Section (Services.jsx)
- Les boutons "Réserver" peuvent rediriger vers le formulaire de contact
- Ou créer un modal de réservation rapide

### 4. Nouvelle fonctionnalité - Réservations
- Créer un composant ReservationModal
- Intégrer avec POST /api/reservations

## Validation et Gestion d'erreurs

### Validation côté serveur
- Email format validation
- Champs requis
- Sanitisation des inputs
- Rate limiting pour éviter le spam

### Gestion d'erreurs frontend
- Messages d'erreur utilisateur-friendly
- Retry logic pour les appels API
- Fallback vers données mock si nécessaire

## Sécurité
- CORS configuré correctement
- Validation et sanitisation des inputs
- Rate limiting sur les endpoints publics
- Pas d'exposition des données sensibles

## États de l'application
- Loading states pour tous les appels API
- Success/Error feedback pour les utilisateurs
- Retry mechanisms pour les appels échoués