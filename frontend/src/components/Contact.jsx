import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock,
  Navigation,
  Car,
  Bus,
  Info,
  Send,
  CheckCircle,
  User,
  MessageSquare,
  Loader2,
  AlertCircle
} from 'lucide-react';
import { mockData } from '../mockData';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
    service: ''
  });
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    // Clear error when user starts typing
    if (submitError) {
      setSubmitError('');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError('');

    try {
      const response = await axios.post(`${BACKEND_URL}/api/contact`, {
        name: formData.name,
        email: formData.email,
        phone: formData.phone || null,
        service: formData.service || null,
        message: formData.message
      });

      if (response.data.success) {
        setFormSubmitted(true);
        // Reset form
        setFormData({
          name: '',
          email: '',
          phone: '',
          message: '',
          service: ''
        });
        
        // Hide success message after 5 seconds
        setTimeout(() => setFormSubmitted(false), 5000);
      }
    } catch (error) {
      console.error('Error submitting contact form:', error);
      setSubmitError(
        error.response?.data?.detail || 
        'Une erreur est survenue. Veuillez réessayer ou nous appeler directement.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const openGoogleMaps = () => {
    window.open(mockData.casinoInfo.googleMapsUrl, '_blank');
  };

  return (
    <section id="contact" className="py-20 bg-gradient-to-br from-black via-red-950/30 to-yellow-900/20">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-gradient-to-r from-yellow-500 to-red-500 text-black font-bold px-6 py-2 text-sm rounded-full">
            LOCALISATION & CONTACT
          </Badge>
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            <span className="text-transparent bg-gradient-to-r from-yellow-400 via-red-500 to-yellow-600 bg-clip-text">
              Trouvez-Nous
            </span>
          </h2>
          <p className="text-xl text-white/80 max-w-3xl mx-auto">
            Situé au cœur d'Oka, Québec, le Casino TRIPLE 7 vous accueille dans un cadre exceptionnel
          </p>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-12">
          {/* Google Maps & Location Info */}
          <div className="space-y-8">
            {/* Google Maps Embed */}
            <Card className="bg-gradient-to-br from-black/80 via-red-950/40 to-black/80 backdrop-blur-sm border border-yellow-500/20 overflow-hidden">
              <CardContent className="p-0">
                <div className="relative h-80 bg-gray-900">
                  {/* Placeholder for Google Maps */}
                  <div className="absolute inset-0 bg-gradient-to-br from-red-900/50 to-yellow-900/50 flex items-center justify-center">
                    <div className="text-center">
                      <MapPin className="h-16 w-16 text-yellow-400 mx-auto mb-4" />
                      <h3 className="text-2xl font-bold text-white mb-2">Casino TRIPLE 7</h3>
                      <p className="text-white/80 mb-4">{mockData.casinoInfo.address}</p>
                      <Button 
                        className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-semibold px-6 py-2 rounded-full"
                        onClick={openGoogleMaps}
                      >
                        <Navigation className="h-4 w-4 mr-2" />
                        Ouvrir dans Google Maps
                      </Button>
                    </div>
                  </div>
                  
                  {/* Interactive overlay */}
                  <div className="absolute inset-0 bg-black/20 hover:bg-black/10 transition-colors duration-300 cursor-pointer" onClick={openGoogleMaps}></div>
                </div>
              </CardContent>
            </Card>

            {/* Location Details */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Contact Info */}
              <Card className="bg-gradient-to-br from-black/80 via-red-950/40 to-black/80 backdrop-blur-sm border border-red-500/20">
                <CardHeader>
                  <CardTitle className="text-white flex items-center space-x-3">
                    <Phone className="h-6 w-6 text-red-400" />
                    <span>Contact</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <p className="text-white/60 text-sm">Téléphone</p>
                    <p className="text-white font-semibold text-lg">{mockData.casinoInfo.phone}</p>
                  </div>
                  <div>
                    <p className="text-white/60 text-sm">Email</p>
                    <p className="text-white font-semibold">{mockData.casinoInfo.email}</p>
                  </div>
                </CardContent>
              </Card>

              {/* Access Info */}
              <Card className="bg-gradient-to-br from-black/80 via-yellow-950/40 to-black/80 backdrop-blur-sm border border-yellow-500/20">
                <CardHeader>
                  <CardTitle className="text-white flex items-center space-x-3">
                    <Car className="h-6 w-6 text-yellow-400" />
                    <span>Accès</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center space-x-2">
                    <Car className="h-5 w-5 text-yellow-400" />
                    <span className="text-white/80">Stationnement gratuit</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Bus className="h-5 w-5 text-yellow-400" />
                    <span className="text-white/80">Transport en commun</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Info className="h-5 w-5 text-yellow-400" />
                    <span className="text-white/80">Accessible PMR</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Contact Form */}
          <div className="space-y-8">
            <Card className="bg-gradient-to-br from-black/80 via-red-950/40 to-black/80 backdrop-blur-sm border border-yellow-500/20">
              <CardHeader>
                <CardTitle className="text-2xl text-white flex items-center space-x-3">
                  <MessageSquare className="h-7 w-7 text-yellow-400" />
                  <span>Nous Contacter</span>
                </CardTitle>
                <p className="text-white/70">Réservation, information ou demande particulière</p>
              </CardHeader>
              <CardContent>
                {formSubmitted ? (
                  <div className="text-center py-8">
                    <CheckCircle className="h-16 w-16 text-green-400 mx-auto mb-4" />
                    <h3 className="text-xl font-bold text-white mb-2">Message envoyé!</h3>
                    <p className="text-white/80">Nous vous répondrons dans les plus brefs délais.</p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    {submitError && (
                      <div className="bg-red-500/20 border border-red-500/50 rounded-lg p-4 flex items-start space-x-3">
                        <AlertCircle className="h-5 w-5 text-red-400 mt-0.5 flex-shrink-0" />
                        <p className="text-red-200 text-sm">{submitError}</p>
                      </div>
                    )}

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-white/80 text-sm font-medium mb-2">
                          <User className="h-4 w-4 inline mr-2" />
                          Nom complet *
                        </label>
                        <Input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          className="bg-black/50 border-white/20 text-white placeholder:text-white/50 focus:border-yellow-400"
                          placeholder="Votre nom"
                          required
                          disabled={isSubmitting}
                        />
                      </div>
                      <div>
                        <label className="block text-white/80 text-sm font-medium mb-2">
                          <Mail className="h-4 w-4 inline mr-2" />
                          Email *
                        </label>
                        <Input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          className="bg-black/50 border-white/20 text-white placeholder:text-white/50 focus:border-yellow-400"
                          placeholder="votre@email.com"
                          required
                          disabled={isSubmitting}
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-white/80 text-sm font-medium mb-2">
                          <Phone className="h-4 w-4 inline mr-2" />
                          Téléphone
                        </label>
                        <Input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleInputChange}
                          className="bg-black/50 border-white/20 text-white placeholder:text-white/50 focus:border-yellow-400"
                          placeholder="(450) 000-0000"
                          disabled={isSubmitting}
                        />
                      </div>
                      <div>
                        <label className="block text-white/80 text-sm font-medium mb-2">Service</label>
                        <select
                          name="service"
                          value={formData.service}
                          onChange={handleInputChange}
                          className="w-full bg-black/50 border border-white/20 text-white rounded-md px-3 py-2 focus:border-yellow-400 focus:outline-none disabled:opacity-50"
                          disabled={isSubmitting}
                        >
                          <option value="">Sélectionnez un service</option>
                          <option value="reservation-table">Réservation Table</option>
                          <option value="reservation-restaurant">Réservation Restaurant</option>
                          <option value="evenement-prive">Événement Privé</option>
                          <option value="information">Information Générale</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-white/80 text-sm font-medium mb-2">
                        <MessageSquare className="h-4 w-4 inline mr-2" />
                        Message *
                      </label>
                      <Textarea
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        rows={4}
                        className="bg-black/50 border-white/20 text-white placeholder:text-white/50 focus:border-yellow-400 resize-none"
                        placeholder="Votre message..."
                        required
                        disabled={isSubmitting}
                      />
                    </div>

                    <Button 
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-bold py-3 rounded-full shadow-lg hover:shadow-red-500/50 transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                    >
                      {isSubmitting ? (
                        <Loader2 className="h-5 w-5 mr-2 animate-spin" />
                      ) : (
                        <Send className="h-5 w-5 mr-2" />
                      )}
                      {isSubmitting ? 'Envoi en cours...' : 'Envoyer le Message'}
                    </Button>
                  </form>
                )}
              </CardContent>
            </Card>

            {/* Opening Hours */}
            <Card className="bg-gradient-to-br from-black/80 via-yellow-950/40 to-black/80 backdrop-blur-sm border border-yellow-500/20">
              <CardHeader>
                <CardTitle className="text-white flex items-center space-x-3">
                  <Clock className="h-6 w-6 text-yellow-400" />
                  <span>Heures d'Ouverture</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-2">
                  {Object.entries(mockData.openingHours).map(([day, hours]) => (
                    <div key={day} className="flex justify-between items-center py-1">
                      <span className="text-white/80 capitalize text-sm">{day}</span>
                      <span className="text-yellow-400 font-semibold text-sm">{hours}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;

  return (
    <section id="contact" className="py-20 bg-gradient-to-br from-black via-red-950/30 to-yellow-900/20">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-gradient-to-r from-yellow-500 to-red-500 text-black font-bold px-6 py-2 text-sm rounded-full">
            LOCALISATION & CONTACT
          </Badge>
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            <span className="text-transparent bg-gradient-to-r from-yellow-400 via-red-500 to-yellow-600 bg-clip-text">
              Trouvez-Nous
            </span>
          </h2>
          <p className="text-xl text-white/80 max-w-3xl mx-auto">
            Situé au cœur d'Oka, Québec, le Casino TRIPLE 7 vous accueille dans un cadre exceptionnel
          </p>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-12">
          {/* Google Maps & Location Info */}
          <div className="space-y-8">
            {/* Google Maps Embed */}
            <Card className="bg-gradient-to-br from-black/80 via-red-950/40 to-black/80 backdrop-blur-sm border border-yellow-500/20 overflow-hidden">
              <CardContent className="p-0">
                <div className="relative h-80 bg-gray-900">
                  {/* Placeholder for Google Maps */}
                  <div className="absolute inset-0 bg-gradient-to-br from-red-900/50 to-yellow-900/50 flex items-center justify-center">
                    <div className="text-center">
                      <MapPin className="h-16 w-16 text-yellow-400 mx-auto mb-4" />
                      <h3 className="text-2xl font-bold text-white mb-2">Casino TRIPLE 7</h3>
                      <p className="text-white/80 mb-4">{mockData.casinoInfo.address}</p>
                      <Button 
                        className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-semibold px-6 py-2 rounded-full"
                        onClick={openGoogleMaps}
                      >
                        <Navigation className="h-4 w-4 mr-2" />
                        Ouvrir dans Google Maps
                      </Button>
                    </div>
                  </div>
                  
                  {/* Interactive overlay */}
                  <div className="absolute inset-0 bg-black/20 hover:bg-black/10 transition-colors duration-300 cursor-pointer" onClick={openGoogleMaps}></div>
                </div>
              </CardContent>
            </Card>

            {/* Location Details */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Contact Info */}
              <Card className="bg-gradient-to-br from-black/80 via-red-950/40 to-black/80 backdrop-blur-sm border border-red-500/20">
                <CardHeader>
                  <CardTitle className="text-white flex items-center space-x-3">
                    <Phone className="h-6 w-6 text-red-400" />
                    <span>Contact</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <p className="text-white/60 text-sm">Téléphone</p>
                    <p className="text-white font-semibold text-lg">{mockData.casinoInfo.phone}</p>
                  </div>
                  <div>
                    <p className="text-white/60 text-sm">Email</p>
                    <p className="text-white font-semibold">{mockData.casinoInfo.email}</p>
                  </div>
                </CardContent>
              </Card>

              {/* Access Info */}
              <Card className="bg-gradient-to-br from-black/80 via-yellow-950/40 to-black/80 backdrop-blur-sm border border-yellow-500/20">
                <CardHeader>
                  <CardTitle className="text-white flex items-center space-x-3">
                    <Car className="h-6 w-6 text-yellow-400" />
                    <span>Accès</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center space-x-2">
                    <Car className="h-5 w-5 text-yellow-400" />
                    <span className="text-white/80">Stationnement gratuit</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Bus className="h-5 w-5 text-yellow-400" />
                    <span className="text-white/80">Transport en commun</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Info className="h-5 w-5 text-yellow-400" />
                    <span className="text-white/80">Accessible PMR</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Contact Form */}
          <div className="space-y-8">
            <Card className="bg-gradient-to-br from-black/80 via-red-950/40 to-black/80 backdrop-blur-sm border border-yellow-500/20">
              <CardHeader>
                <CardTitle className="text-2xl text-white flex items-center space-x-3">
                  <MessageSquare className="h-7 w-7 text-yellow-400" />
                  <span>Nous Contacter</span>
                </CardTitle>
                <p className="text-white/70">Réservation, information ou demande particulière</p>
              </CardHeader>
              <CardContent>
                {formSubmitted ? (
                  <div className="text-center py-8">
                    <CheckCircle className="h-16 w-16 text-green-400 mx-auto mb-4" />
                    <h3 className="text-xl font-bold text-white mb-2">Message envoyé!</h3>
                    <p className="text-white/80">Nous vous répondrons dans les plus brefs délais.</p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-white/80 text-sm font-medium mb-2">
                          <User className="h-4 w-4 inline mr-2" />
                          Nom complet
                        </label>
                        <Input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          className="bg-black/50 border-white/20 text-white placeholder:text-white/50 focus:border-yellow-400"
                          placeholder="Votre nom"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-white/80 text-sm font-medium mb-2">
                          <Mail className="h-4 w-4 inline mr-2" />
                          Email
                        </label>
                        <Input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          className="bg-black/50 border-white/20 text-white placeholder:text-white/50 focus:border-yellow-400"
                          placeholder="votre@email.com"
                          required
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-white/80 text-sm font-medium mb-2">
                          <Phone className="h-4 w-4 inline mr-2" />
                          Téléphone
                        </label>
                        <Input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleInputChange}
                          className="bg-black/50 border-white/20 text-white placeholder:text-white/50 focus:border-yellow-400"
                          placeholder="(450) 000-0000"
                        />
                      </div>
                      <div>
                        <label className="block text-white/80 text-sm font-medium mb-2">Service</label>
                        <select
                          name="service"
                          value={formData.service}
                          onChange={handleInputChange}
                          className="w-full bg-black/50 border border-white/20 text-white rounded-md px-3 py-2 focus:border-yellow-400 focus:outline-none"
                        >
                          <option value="">Sélectionnez un service</option>
                          <option value="reservation-table">Réservation Table</option>
                          <option value="reservation-restaurant">Réservation Restaurant</option>
                          <option value="evenement-prive">Événement Privé</option>
                          <option value="information">Information Générale</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-white/80 text-sm font-medium mb-2">
                        <MessageSquare className="h-4 w-4 inline mr-2" />
                        Message
                      </label>
                      <Textarea
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        rows={4}
                        className="bg-black/50 border-white/20 text-white placeholder:text-white/50 focus:border-yellow-400 resize-none"
                        placeholder="Votre message..."
                        required
                      />
                    </div>

                    <Button 
                      type="submit"
                      className="w-full bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-bold py-3 rounded-full shadow-lg hover:shadow-red-500/50 transition-all duration-300 transform hover:scale-105"
                    >
                      <Send className="h-5 w-5 mr-2" />
                      Envoyer le Message
                    </Button>
                  </form>
                )}
              </CardContent>
            </Card>

            {/* Opening Hours */}
            <Card className="bg-gradient-to-br from-black/80 via-yellow-950/40 to-black/80 backdrop-blur-sm border border-yellow-500/20">
              <CardHeader>
                <CardTitle className="text-white flex items-center space-x-3">
                  <Clock className="h-6 w-6 text-yellow-400" />
                  <span>Heures d'Ouverture</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-2">
                  {Object.entries(mockData.openingHours).map(([day, hours]) => (
                    <div key={day} className="flex justify-between items-center py-1">
                      <span className="text-white/80 capitalize text-sm">{day}</span>
                      <span className="text-yellow-400 font-semibold text-sm">{hours}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;