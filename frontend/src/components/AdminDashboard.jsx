import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { 
  LogOut, 
  Trophy, 
  Settings, 
  Plus, 
  Edit, 
  Trash2, 
  DollarSign,
  Calendar,
  User,
  Mail,
  CheckCircle,
  XCircle,
  MessageSquare
} from 'lucide-react';
import { EventsTab, PromotionsTab } from './AdminTabs';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;

const AdminDashboard = ({ onLogout }) => {
  const [winners, setWinners] = useState([]);
  const [contactMessages, setContactMessages] = useState([]);
  const [reservations, setReservations] = useState([]);
  const [events, setEvents] = useState([]);
  const [promotions, setPromotions] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [newWinner, setNewWinner] = useState({
    name: '',
    amount: '',
    game: '',
    date: new Date().toISOString().split('T')[0],
    photo: ''
  });
  const [newEvent, setNewEvent] = useState({
    title: '',
    description: '',
    date: new Date().toISOString().split('T')[0],
    time: '',
    price: '',
    image: '',
    category: 'general'
  });
  const [newPromotion, setNewPromotion] = useState({
    title: '',
    description: '',
    startDate: new Date().toISOString().split('T')[0],
    endDate: new Date().toISOString().split('T')[0],
    discountPercent: '',
    discountAmount: '',
    code: '',
    image: ''
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setIsLoading(true);
    try {
      const [winnersRes, contactRes, reservationsRes, eventsRes, promotionsRes] = await Promise.all([
        axios.get(`${BACKEND_URL}/api/winners`),
        axios.get(`${BACKEND_URL}/api/contact`),
        axios.get(`${BACKEND_URL}/api/reservations`),
        axios.get(`${BACKEND_URL}/api/events`),
        axios.get(`${BACKEND_URL}/api/promotions`)
      ]);

      setWinners(winnersRes.data.winners || []);
      setContactMessages(contactRes.data.messages || []);
      setReservations(reservationsRes.data.reservations || []);
      setEvents(eventsRes.data.events || []);
      setPromotions(promotionsRes.data.promotions || []);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAddWinner = async (e) => {
    e.preventDefault();
    try {
      const winnerData = {
        ...newWinner,
        amount: parseFloat(newWinner.amount),
        date: new Date(newWinner.date).toISOString()
      };

      await axios.post(`${BACKEND_URL}/api/winners`, winnerData);
      
      setNewWinner({
        name: '',
        amount: '',
        game: '',
        date: new Date().toISOString().split('T')[0],
        photo: ''
      });
      
      fetchData(); // Refresh data
    } catch (error) {
      console.error('Error adding winner:', error);
    }
  };

  const handleAddEvent = async (e) => {
    e.preventDefault();
    try {
      const eventData = {
        ...newEvent,
        price: newEvent.price ? parseFloat(newEvent.price) : null
      };

      await axios.post(`${BACKEND_URL}/api/events`, eventData);
      
      setNewEvent({
        title: '',
        description: '',
        date: new Date().toISOString().split('T')[0],
        time: '',
        price: '',
        image: '',
        category: 'general'
      });
      
      fetchData();
    } catch (error) {
      console.error('Error adding event:', error);
    }
  };

  const handleAddPromotion = async (e) => {
    e.preventDefault();
    try {
      const promotionData = {
        ...newPromotion,
        discountPercent: newPromotion.discountPercent ? parseInt(newPromotion.discountPercent) : null,
        discountAmount: newPromotion.discountAmount ? parseFloat(newPromotion.discountAmount) : null
      };

      await axios.post(`${BACKEND_URL}/api/promotions`, promotionData);
      
      setNewPromotion({
        title: '',
        description: '',
        startDate: new Date().toISOString().split('T')[0],
        endDate: new Date().toISOString().split('T')[0],
        discountPercent: '',
        discountAmount: '',
        code: '',
        image: ''
      });
      
      fetchData();
    } catch (error) {
      console.error('Error adding promotion:', error);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('adminAuth');
    onLogout(false);
  };

  const formatAmount = (amount) => {
    return new Intl.NumberFormat('fr-CA', {
      style: 'currency',
      currency: 'CAD'
    }).format(amount);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('fr-CA');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-red-950/20 to-black p-4">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-transparent bg-gradient-to-r from-yellow-400 to-red-500 bg-clip-text">
            Administration Casino TRIPLE 7
          </h1>
          <p className="text-white/70">Tableau de bord administrateur</p>
        </div>
        <Button 
          onClick={handleLogout}
          variant="outline"
          className="border-red-500/50 text-red-400 hover:bg-red-500/20"
        >
          <LogOut className="h-4 w-4 mr-2" />
          Déconnexion
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card className="bg-gradient-to-br from-black/80 via-yellow-950/40 to-black/80 border border-yellow-500/20">
          <CardContent className="p-6">
            <div className="flex items-center space-x-4">
              <Trophy className="h-8 w-8 text-yellow-400" />
              <div>
                <p className="text-yellow-400 font-semibold">Gagnants</p>
                <p className="text-2xl text-white font-bold">{winners.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-black/80 via-red-950/40 to-black/80 border border-red-500/20">
          <CardContent className="p-6">
            <div className="flex items-center space-x-4">
              <MessageSquare className="h-8 w-8 text-red-400" />
              <div>
                <p className="text-red-400 font-semibold">Messages</p>
                <p className="text-2xl text-white font-bold">{contactMessages.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-black/80 via-green-950/40 to-black/80 border border-green-500/20">
          <CardContent className="p-6">
            <div className="flex items-center space-x-4">
              <Calendar className="h-8 w-8 text-green-400" />
              <div>
                <p className="text-green-400 font-semibold">Réservations</p>
                <p className="text-2xl text-white font-bold">{reservations.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-black/80 via-blue-950/40 to-black/80 border border-blue-500/20">
          <CardContent className="p-6">
            <div className="flex items-center space-x-4">
              <Calendar className="h-8 w-8 text-blue-400" />
              <div>
                <p className="text-blue-400 font-semibold">Événements</p>
                <p className="text-2xl text-white font-bold">{events.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-black/80 via-purple-950/40 to-black/80 border border-purple-500/20">
          <CardContent className="p-6">
            <div className="flex items-center space-x-4">
              <CheckCircle className="h-8 w-8 text-purple-400" />
              <div>
                <p className="text-purple-400 font-semibold">Promotions</p>
                <p className="text-2xl text-white font-bold">{promotions.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="winners" className="space-y-6">
        <TabsList className="bg-black/50 border border-white/20">
          <TabsTrigger value="winners" className="data-[state=active]:bg-yellow-600/20 data-[state=active]:text-yellow-400">
            <Trophy className="h-4 w-4 mr-2" />
            Gagnants
          </TabsTrigger>
          <TabsTrigger value="messages" className="data-[state=active]:bg-red-600/20 data-[state=active]:text-red-400">
            <MessageSquare className="h-4 w-4 mr-2" />
            Messages
          </TabsTrigger>
          <TabsTrigger value="reservations" className="data-[state=active]:bg-green-600/20 data-[state=active]:text-green-400">
            <Calendar className="h-4 w-4 mr-2" />
            Réservations
          </TabsTrigger>
          <TabsTrigger value="events" className="data-[state=active]:bg-blue-600/20 data-[state=active]:text-blue-400">
            <Calendar className="h-4 w-4 mr-2" />
            Événements
          </TabsTrigger>
          <TabsTrigger value="promotions" className="data-[state=active]:bg-purple-600/20 data-[state=active]:text-purple-400">
            <CheckCircle className="h-4 w-4 mr-2" />
            Promotions
          </TabsTrigger>
        </TabsList>

        {/* Winners Tab */}
        <TabsContent value="winners" className="space-y-6">
          {/* Add New Winner Form */}
          <Card className="bg-gradient-to-br from-black/80 via-yellow-950/40 to-black/80 border border-yellow-500/20">
            <CardHeader>
              <CardTitle className="text-white flex items-center space-x-2">
                <Plus className="h-5 w-5 text-yellow-400" />
                <span>Ajouter un nouveau gagnant</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleAddWinner} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                  placeholder="Nom du gagnant"
                  value={newWinner.name}
                  onChange={(e) => setNewWinner({...newWinner, name: e.target.value})}
                  className="bg-black/50 border-white/20 text-white"
                  required
                />
                <Input
                  type="number"
                  step="0.01"
                  placeholder="Montant gagné"
                  value={newWinner.amount}
                  onChange={(e) => setNewWinner({...newWinner, amount: e.target.value})}
                  className="bg-black/50 border-white/20 text-white"
                  required
                />
                <Input
                  placeholder="Jeu"
                  value={newWinner.game}
                  onChange={(e) => setNewWinner({...newWinner, game: e.target.value})}
                  className="bg-black/50 border-white/20 text-white"
                  required
                />
                <Input
                  type="date"
                  value={newWinner.date}
                  onChange={(e) => setNewWinner({...newWinner, date: e.target.value})}
                  className="bg-black/50 border-white/20 text-white"
                  required
                />
                <Input
                  placeholder="URL de la photo (optionnel)"
                  value={newWinner.photo}
                  onChange={(e) => setNewWinner({...newWinner, photo: e.target.value})}
                  className="bg-black/50 border-white/20 text-white"
                />
                <Button 
                  type="submit"
                  className="bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 text-black font-semibold"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Ajouter le gagnant
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Winners List */}
          <Card className="bg-gradient-to-br from-black/80 via-red-950/40 to-black/80 border border-red-500/20">
            <CardHeader>
              <CardTitle className="text-white">Liste des gagnants</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {winners.map((winner) => (
                  <div key={winner.id} className="bg-black/50 rounded-lg p-4 border border-white/10">
                    <div className="flex justify-between items-start">
                      <div className="space-y-2">
                        <h3 className="text-white font-semibold text-lg">{winner.name}</h3>
                        <div className="flex items-center space-x-4">
                          <Badge className="bg-green-600/20 text-green-400">
                            {formatAmount(winner.amount)}
                          </Badge>
                          <span className="text-white/70">{winner.game}</span>
                          <span className="text-white/50 text-sm">{formatDate(winner.date)}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Messages Tab */}
        <TabsContent value="messages" className="space-y-6">
          <Card className="bg-gradient-to-br from-black/80 via-red-950/40 to-black/80 border border-red-500/20">
            <CardHeader>
              <CardTitle className="text-white">Messages de contact</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {contactMessages.map((message) => (
                  <div key={message.id} className="bg-black/50 rounded-lg p-4 border border-white/10">
                    <div className="space-y-3">
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="text-white font-semibold">{message.name}</h3>
                          <p className="text-white/70">{message.email}</p>
                          {message.phone && <p className="text-white/70">{message.phone}</p>}
                        </div>
                        <Badge className={message.status === 'new' ? 'bg-yellow-600/20 text-yellow-400' : 'bg-green-600/20 text-green-400'}>
                          {message.status === 'new' ? 'Nouveau' : 'Traité'}
                        </Badge>
                      </div>
                      {message.service && (
                        <p className="text-blue-400 text-sm">Service: {message.service}</p>
                      )}
                      <p className="text-white/80">{message.message}</p>
                      <p className="text-white/50 text-sm">{formatDate(message.createdAt)}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Reservations Tab */}
        <TabsContent value="reservations" className="space-y-6">
          <Card className="bg-gradient-to-br from-black/80 via-green-950/40 to-black/80 border border-green-500/20">
            <CardHeader>
              <CardTitle className="text-white">Réservations</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {reservations.map((reservation) => (
                  <div key={reservation.id} className="bg-black/50 rounded-lg p-4 border border-white/10">
                    <div className="space-y-3">
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="text-white font-semibold">{reservation.name}</h3>
                          <p className="text-white/70">{reservation.email}</p>
                          <p className="text-white/70">{reservation.phone}</p>
                        </div>
                        <Badge className={reservation.status === 'pending' ? 'bg-yellow-600/20 text-yellow-400' : 'bg-green-600/20 text-green-400'}>
                          {reservation.status === 'pending' ? 'En attente' : 'Confirmé'}
                        </Badge>
                      </div>
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <span className="text-white/50">Service:</span>
                          <span className="text-white ml-2">{reservation.service}</span>
                        </div>
                        {reservation.partySize && (
                          <div>
                            <span className="text-white/50">Personnes:</span>
                            <span className="text-white ml-2">{reservation.partySize}</span>
                          </div>
                        )}
                        {reservation.preferredDate && (
                          <div>
                            <span className="text-white/50">Date souhaitée:</span>
                            <span className="text-white ml-2">{formatDate(reservation.preferredDate)}</span>
                          </div>
                        )}
                        {reservation.preferredTime && (
                          <div>
                            <span className="text-white/50">Heure:</span>
                            <span className="text-white ml-2">{reservation.preferredTime}</span>
                          </div>
                        )}
                      </div>
                      {reservation.message && (
                        <p className="text-white/80">{reservation.message}</p>
                      )}
                      <p className="text-white/50 text-sm">{formatDate(reservation.createdAt)}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Events Tab */}
        <TabsContent value="events" className="space-y-6">
          <EventsTab 
            events={events}
            newEvent={newEvent}
            setNewEvent={setNewEvent}
            handleAddEvent={handleAddEvent}
          />
        </TabsContent>

        {/* Promotions Tab */}
        <TabsContent value="promotions" className="space-y-6">
          <PromotionsTab 
            promotions={promotions}
            newPromotion={newPromotion}
            setNewPromotion={setNewPromotion}
            handleAddPromotion={handleAddPromotion}
          />
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default AdminDashboard;