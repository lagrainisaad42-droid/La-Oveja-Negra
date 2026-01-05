import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Phone, MapPin, Clock, Facebook, 
  Star, ArrowRight, Menu, X, Camera, Quote, Heart, 
  CheckCircle, AlertTriangle, ExternalLink, Plus, Minus, Maximize2, Search, 
  Award, Utensils, GlassWater, Wine, Users, ChefHat, Leaf
} from 'lucide-react';

const App = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeReview, setActiveReview] = useState(0);
  const [isOpen, setIsOpen] = useState(false);
  const [isMenuModalOpen, setIsMenuModalOpen] = useState(false);
  const [expandedCategory, setExpandedCategory] = useState(null);
  const [selectedImage, setSelectedImage] = useState(null);
  const [likedReviews, setLikedReviews] = useState(new Set());
  const [searchQuery, setSearchQuery] = useState('');
  const [isHovering, setIsHovering] = useState(false);
  const [showHours, setShowHours] = useState(false);
  
  const heroRef = useRef(null);
  const aboutRef = useRef(null);
  const reviewsRef = useRef(null);
  const contactRef = useRef(null);
  const hoursRef = useRef(null);

  const galleryImages = [
    'https://berjadigital-b231.kxcdn.com/wp-content/uploads/2019/04/fachada-restaurante-oveja-negra.jpg',
    'https://lh3.googleusercontent.com/p/AF1QipMB2l_Qi9ZX9yiJAWqVRN8fYeKAauN8OfXzSQyP=s680-w680-h510-rw',
    'https://lh3.googleusercontent.com/p/AF1QipPSQCfKaYbYsFD3wL0PBuKFS4D06ZYHG8b_46n_=s680-w680-h510-rw',
    'https://lh3.googleusercontent.com/gps-cs-s/AG0ilSxpH1OXlwbdLS0MAe7oKEuOxA7zuyRfgKwkKMdivLxPMBqxeTAq0K6fRmXsB6gGPI00uL39Hh2bma6Qd9UIsZEk9m1REZOvGrzkUpud-MkVZGU7hU2eYFeMfRPvTGVsTXMi4DA=s680-w680-h510-rw',
    'https://lh3.googleusercontent.com/gps-cs-s/AG0ilSzeGlSgdOrKSg5Yn1Fvv3qF2ZwV63ytdfmGBfZCuDXS-i1LuPmPnuCYfLtfKpk7bTyrLXWz8_OnfJQltxbyw6QI_diV2xGi4SVtHtAEQpc_e9WOXMESphURCKoLTGSLhz6SOgIl=s680-w680-h510-rw',
    'https://lh3.googleusercontent.com/gps-cs-s/AG0ilSy7DTnYLZitqFHQfAiiAkHwQQRkYL0DafrcKENAo0N2JgL5gpNZk38hN3Z4axfPP6V2WjjQkrouev5xuNWn1M5BWJt8ltJNMdxSRe2kJUBqyNEZttSU6ummGT-6b6UW0Hg8g5c=s680-w680-h510-rw',
    'https://lh3.googleusercontent.com/p/AF1QipOrfkTA8cP83XRGT1lDAnThG_WgpB3PsEX_uCA6=s680-w680-h510-rw',
    'https://lh3.googleusercontent.com/gps-cs-s/AG0ilSwhAM0hUjb2whP7Vy_FbxqieLekEsziNaVrLpQ0b5aELmGYqAU_bue65ZkSc9IQJeBEw22XSHhcZ87a4fIqzrJ1yQbVl9re93KHr36dWtBlUdHh1uPRS5-pU9rK6eIygjdX9zPOug=s680-w680-h510-rw',
    'https://lh3.googleusercontent.com/p/AF1QipNd5c_SaR6bCeLLW7dWbqJTwf5xYHmTUbLeNF_r=s680-w680-h510-rw'
  ];

  const reviews = [
    {
      id: 1,
      name: "motoclub LINARES",
      rating: 5,
      date: "Hace un año",
      text: "Muy buena cocina y excelente trato personal.",
      photos: [],
      type: "Local Guide"
    },
    {
      id: 2,
      name: "ARS",
      rating: 5,
      date: "Hace 4 años",
      text: "Muy buen sitio en el corazón de Berja. Se respira familiaridad y buen rollo. Buenos precios, comida casera y tapas de buen tamaño. Repetiré sin duda, ya que pasó bastante por allí. El servicio es rápido tanto fuera como dentro.",
      photos: [
        'https://lh3.googleusercontent.com/p/AF1QipMB2l_Qi9ZX9yiJAWqVRN8fYeKAauN8OfXzSQyP=s680-w680-h510-rw',
        'https://lh3.googleusercontent.com/p/AF1QipPSQCfKaYbYsFD3wL0PBuKFS4D06ZYHG8b_46n_=s680-w680-h510-rw'
      ],
      type: "Local Guide"
    },
    {
      id: 3,
      name: "Alejandro Navarro",
      rating: 5,
      date: "Hace 8 años",
      text: "Sitio estupendo, con buenas tapas y buen ambiente. Sitio barato y pasar un rato muy agradable. Muy recomendable!",
      photos: [
        'https://lh3.googleusercontent.com/gps-cs-s/AG0ilSxpH1OXlwbdLS0MAe7oKEuOxA7zuyRfgKwkKMdivLxPMBqxeTAq0K6fRmXsB6gGPI00uL39Hh2bma6Qd9UIsZEk9m1REZOvGrzkUpud-MkVZGU7hU2eYFeMfRPvTGVsTXMi4DA=s680-w680-h510-rw',
        'https://lh3.googleusercontent.com/gps-cs-s/AG0ilSzeGlSgdOrKSg5Yn1Fvv3qF2ZwV63ytdfmGBfZCuDXS-i1LuPmPnuCYfLtfKpk7bTyrLXWz8_OnfJQltxbyw6QI_diV2xGi4SVtHtAEQpc_e9WOXMESphURCKoLTGSLhz6SOgIl=s680-w680-h510-rw'
      ],
      type: "Local Guide"
    },
    {
      id: 4,
      name: "Alba Jimenez",
      rating: 5,
      date: "Hace 6 años",
      text: "Bar nuevo (traspasado) de Berja con muy buenas tapas y tinto con limón!! Recomiendo!!",
      photos: [
        'https://lh3.googleusercontent.com/gps-cs-s/AG0ilSy7DTnYLZitqFHQfAiiAkHwQQRkYL0DafrcKENAo0N2JgL5gpNZk38hN3Z4axfPP6V2WjjQkrouev5xuNWn1M5BWJt8ltJNMdxSRe2kJUBqyNEZttSU6ummGT-6b6UW0Hg8g5c=s680-w680-h510-rw',
        'https://lh3.googleusercontent.com/p/AF1QipOrfkTA8cP83XRGT1lDAnThG_WgpB3PsEX_uCA6=s680-w680-h510-rw',
        'https://lh3.googleusercontent.com/gps-cs-s/AG0ilSwhAM0hUjb2whP7Vy_FbxqieLekEsziNaVrLpQ0b5aELmGYqAU_bue65ZkSc9IQJeBEw22XSHhcZ87a4fIqzrJ1yQbVl9re93KHr36dWtBlUdHh1uPRS5-pU9rK6eIygjdX9zPOug=s680-w680-h510-rw'
      ],
      type: "Local Guide"
    },
    {
      id: 5,
      name: "Ayelen Giambroni Brac",
      rating: 5,
      date: "Hace 2 años",
      text: "Hemos comido muy bien, el servicio ha sido rápido y bueno, volveremos a tapear otra vez seguro. 7 tapas y 4 bebidas nos salió a 20€ dos personas. No le pongo 5 estrellas porque la zona de las mesas y algunas mesas no estaban...",
      photos: [],
      type: "Reseña"
    },
    {
      id: 6,
      name: "Eva Tarin",
      rating: 5,
      date: "Hace 6 años",
      text: "Me encanta la decoración. Además hoy llueve y he podido entrar con perrita 🐶🐶🐶",
      photos: [
        'https://lh3.googleusercontent.com/p/AF1QipNd5c_SaR6bCeLLW7dWbqJTwf5xYHmTUbLeNF_r=s680-w680-h510-rw'
      ],
      type: "Local Guide"
    },
    {
      id: 7,
      name: "Rodrigo y loreto",
      rating: 5,
      date: "Hace 4 años",
      text: "Ruta gastronómica. Tapa al fino romero. Buena presentación. Muy rica",
      photos: [
        'https://lh3.googleusercontent.com/gps-cs-s/AG0ilSzeGlSgdOrKSg5Yn1Fvv3qF2ZwV63ytdfmGBfZCuDXS-i1LuPmPnuCYfLtfKpk7bTyrLXWz8_OnfJQltxbyw6QI_diV2xGi4SVtHtAEQpc_e9WOXMESphURCKoLTGSLhz6SOgIl=s680-w680-h510-rw'
      ],
      type: "Local Guide"
    }
  ];

  // Updated menu items with exact categories as requested
  const menuItems = {
    "Cervezas": [
      "Estrella Galicia",
      "Foster's"
    ],
    "Cherigan": [
      "Secreto Y Alioli",
      "Sajonia",
      "Serrano",
      "Atun",
      "Lomo",
      "York",
      "Beicon",
      "Pizza",
      "Queso De Cabra",
      "Sobrasada"
    ],
    "Otros": [
      "Ovejo",
      "Guay",
      "Carne Con Tomate",
      "Lagrimitas",
      "Pinchos",
      "Burrito",
      "Hamburguesa",
      "Lomo Con Cebolla Caramelizada",
      "Papas A Lo Pobre",
      "Calamares Fritos",
      "Bravas",
      "Croquetas De Pollo",
      "Lomo Picado",
      "Inglesas",
      "Costilla Al Ajillo",
      "Cherigan Pizza",
      "Cherigan Sajonia",
      "Cherigan Serrano",
      "Cherigan Atun",
      "Patatas Foster's",
      "Lomo Guay",
      "Carne Con Tomate Y Almendras",
      "Ensaladilla Rusa",
      "Calamares Fritos Y Plancha",
      "Atun A La Plancha",
      "Patatas Con Alioli Y Anchoas",
      "Bombas",
      "Patatas Inglesas",
      "Brochetas De Jamon Y Queso",
      "Champiñones",
      "Berengena Con Miel",
      "Bacalao Frito"
    ]
  };

  // Auto-rotate reviews
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveReview((prev) => (prev + 1) % reviews.length);
    }, 7000);
    return () => clearInterval(interval);
  }, []);

  // Check if open based on current day and time
  useEffect(() => {
    const checkOpenStatus = () => {
      const now = new Date();
      const day = now.getDay(); // 0 = Sunday, 1 = Monday, ..., 6 = Saturday
      const hour = now.getHours();
      const minute = now.getMinutes();
      const currentTime = hour * 60 + minute;

      // Define opening hours
      const openingHours = {
        0: { open: 8*60+30, close: 17*60 }, // Sunday
        1: { open: null, close: null }, // Monday - Closed
        2: { open: 8*60, close: 17*60 }, // Tuesday
        3: { open: 8*60, close: 17*60 }, // Wednesday
        4: { open: 8*60, close: 17*60 }, // Thursday
        5: { open: 8*60, close: 17*60 }, // Friday
        6: { open: 8*60+30, close: 23*60 } // Saturday
      };

      // Check if open
      if (day === 1) { // Monday
        setIsOpen(false);
      } else {
        const hours = openingHours[day];
        if (hours.open !== null && hours.close !== null) {
          setIsOpen(currentTime >= hours.open && currentTime < hours.close);
        } else {
          setIsOpen(false);
        }
      }
    };

    // Check immediately and set up interval
    checkOpenStatus();
    const interval = setInterval(checkOpenStatus, 60000); // Check every minute
    return () => clearInterval(interval);
  }, []);

  const scrollToSection = (ref) => {
    if (ref && ref.current) {
      ref.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setIsMenuOpen(false);
  };

  const scrollToHours = () => {
    setShowHours(true);
    setTimeout(() => {
      if (hoursRef.current) {
        hoursRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 100);
    setIsMenuOpen(false);
  };

  const containerVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        staggerChildren: 0.15
      }
    }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0, scale: 0.95 },
    visible: {
      y: 0,
      opacity: 1,
      scale: 1,
      transition: { 
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star 
        key={i} 
        className={`w-5 h-5 ${i < rating ? 'text-red-400 fill-red-400' : 'text-gray-400'}`} 
      />
    ));
  };

  const mapUrl = "https://www.google.com/maps/dir//Av.+Jos%C3%A9+Barrionuevo+Pe%C3%B1a,+22,+04760+Berja,+Almer%C3%ADa/@36.8407591,-2.9440756,16.67z/data=!4m8!4m7!1m0!1m5!1m1!1s0xd7048af19d6f431:0x1ff5fd079a72693d!2m2!1d-2.9448174!2d36.840945?entry=ttu&g_ep=EgoyMDI1MTIwOS4wIKXMDSoKLDEwMDc5MjA2OUgBUAM%3D";
  
  const whatsappUrl = "https://wa.link/h1p293";
  const facebookUrl = "https://www.facebook.com/pages/category/Beer-Garden/Cafe-bar-la-oveja-negra-1418353368439419/?locale2=es_ES&_rdr";

  const toggleCategory = (category) => {
    setExpandedCategory(expandedCategory === category ? null : category);
  };

  const openImageModal = (imageUrl) => {
    setSelectedImage(imageUrl);
  };

  const closeImageModal = () => {
    setSelectedImage(null);
  };

  const toggleLike = (reviewId) => {
    setLikedReviews(prev => {
      const newSet = new Set(prev);
      if (newSet.has(reviewId)) {
        newSet.delete(reviewId);
      } else {
        newSet.add(reviewId);
      }
      return newSet;
    });
  };

  const nextReview = () => {
    setActiveReview((prev) => (prev + 1) % reviews.length);
  };

  // Filter menu items based on search query
  const filteredMenuItems = () => {
    if (!searchQuery.trim()) {
      return menuItems;
    }
    
    const query = searchQuery.toLowerCase();
    const filtered = {};
    
    Object.entries(menuItems).forEach(([category, items]) => {
      const matchingItems = items.filter(item => 
        item.toLowerCase().includes(query)
      );
      
      if (matchingItems.length > 0) {
        filtered[category] = matchingItems;
      }
    });
    
    return filtered;
  };

  // Floating animation for hero section
  const floatingAnimation = {
    y: [0, -10, 0],
    transition: {
      duration: 3,
      repeat: Infinity,
      ease: "easeInOut"
    }
  };

  return (
    <div className="min-h-screen bg-black text-white font-sans" style={{ fontFamily: 'Montserrat, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif' }}>
      {/* Navigation */}
      <nav className="bg-black/90 backdrop-blur-sm fixed w-full z-50 border-b border-red-600/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <motion.button
              onClick={() => scrollToSection(heroRef)}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="text-2xl md:text-3xl font-bold tracking-wide text-red-500 flex items-center"
            >
              <img 
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSfgwZ1AIQN5GhwA8szrNqnLEki1sDe6RVrkQ&s" 
                alt="La Oveja Negra Logo"
                className="w-12 h-12 mr-3 drop-shadow-lg"
              />
              La Oveja Negra
            </motion.button>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-8">
              <motion.button 
                whileHover={{ scale: 1.05, color: "#f87171" }}
                whileTap={{ scale: 0.95 }}
                onClick={() => scrollToSection(heroRef)} 
                className="hover:text-red-400 transition-colors font-medium relative group"
              >
                Inicio
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-red-500 group-hover:w-full transition-all duration-300"></span>
              </motion.button>
              <motion.button 
                whileHover={{ scale: 1.05, color: "#f87171" }}
                whileTap={{ scale: 0.95 }}
                onClick={() => scrollToSection(aboutRef)} 
                className="hover:text-red-400 transition-colors font-medium relative group"
              >
                Quiénes Somos
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-red-500 group-hover:w-full transition-all duration-300"></span>
              </motion.button>
              <motion.button 
                whileHover={{ scale: 1.05, color: "#f87171" }}
                whileTap={{ scale: 0.95 }}
                onClick={() => scrollToSection(reviewsRef)} 
                className="hover:text-red-400 transition-colors font-medium relative group"
              >
                Reseñas
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-red-500 group-hover:w-full transition-all duration-300"></span>
              </motion.button>
              <motion.button 
                whileHover={{ scale: 1.05, color: "#f87171" }}
                whileTap={{ scale: 0.95 }}
                onClick={scrollToHours} 
                className="hover:text-red-400 transition-colors font-medium relative group"
              >
                Horarios
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-red-500 group-hover:w-full transition-all duration-300"></span>
              </motion.button>
              <motion.button 
                whileHover={{ scale: 1.05, color: "#f87171" }}
                whileTap={{ scale: 0.95 }}
                onClick={() => scrollToSection(contactRef)} 
                className="hover:text-red-400 transition-colors font-medium relative group"
              >
                Contacto
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-red-500 group-hover:w-full transition-all duration-300"></span>
              </motion.button>
            </div>

            {/* Mobile menu button */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden text-white focus:outline-none"
            >
              {isMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </motion.button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-black/95 backdrop-blur-sm border-t border-red-600/30"
          >
            <div className="px-4 pt-2 pb-3 space-y-3">
              <motion.button 
                whileHover={{ backgroundColor: 'rgba(255, 255, 255, 0.1)' }}
                whileTap={{ scale: 0.98 }}
                onClick={() => scrollToSection(heroRef)} 
                className="block px-3 py-2 rounded-md hover:bg-gray-800 font-medium w-full text-left"
              >
                Inicio
              </motion.button>
              <motion.button 
                whileHover={{ backgroundColor: 'rgba(255, 255, 255, 0.1)' }}
                whileTap={{ scale: 0.98 }}
                onClick={() => scrollToSection(aboutRef)} 
                className="block px-3 py-2 rounded-md hover:bg-gray-800 font-medium w-full text-left"
              >
                Quiénes Somos
              </motion.button>
              <motion.button 
                whileHover={{ backgroundColor: 'rgba(255, 255, 255, 0.1)' }}
                whileTap={{ scale: 0.98 }}
                onClick={() => scrollToSection(reviewsRef)} 
                className="block px-3 py-2 rounded-md hover:bg-gray-800 font-medium w-full text-left"
              >
                Reseñas
              </motion.button>
              <motion.button 
                whileHover={{ backgroundColor: 'rgba(255, 255, 255, 0.1)' }}
                whileTap={{ scale: 0.98 }}
                onClick={scrollToHours} 
                className="block px-3 py-2 rounded-md hover:bg-gray-800 font-medium w-full text-left"
              >
                Horarios
              </motion.button>
              <motion.button 
                whileHover={{ backgroundColor: 'rgba(255, 255, 255, 0.1)' }}
                whileTap={{ scale: 0.98 }}
                onClick={() => scrollToSection(contactRef)} 
                className="block px-3 py-2 rounded-md hover:bg-gray-800 font-medium w-full text-left"
              >
                Contacto
              </motion.button>
            </div>
          </motion.div>
        )}
      </nav>

      {/* Hero Section */}
      <section ref={heroRef} id="hero" className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/70 to-transparent z-10"></div>
        <img
          src="https://berjadigital-b231.kxcdn.com/wp-content/uploads/2019/04/fachada-restaurante-oveja-negra.jpg"
          alt="La Oveja Negra"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-20 text-center px-4 max-w-4xl"
        >
          <motion.h1 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-4xl md:text-6xl font-bold mb-6 tracking-wide text-red-400 leading-tight drop-shadow-lg"
          >
            La Oveja Negra
          </motion.h1>
          <motion.p 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-xl md:text-2xl text-gray-200 mb-10 font-light drop-shadow"
          >
            Bar & Restaurante en Berja, Almería
          </motion.p>
          
          {/* Status indicator in hero section */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mb-6"
          >
            {isOpen ? (
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-green-600/20 text-green-400 border border-green-500/30">
                <CheckCircle className="w-5 h-5 mr-2" />
                Abierto ahora
              </div>
            ) : (
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-red-600/20 text-red-400 border border-red-500/30">
                <AlertTriangle className="w-5 h-5 mr-2" />
                Cerrado
              </div>
            )}
          </motion.div>
          
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-6 justify-center"
          >
            <motion.a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05, boxShadow: "0 10px 25px -5px rgba(239, 68, 68, 0.5)" }}
              whileTap={{ scale: 0.95 }}
              className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-semibold py-4 px-10 rounded-full transition-all text-lg shadow-xl"
            >
              <div className="flex items-center">
                <Phone className="w-5 h-5 mr-2" />
                Reservar Mesa
              </div>
            </motion.a>
            <motion.button
              onClick={() => setIsMenuModalOpen(true)}
              whileHover={{ scale: 1.05, boxShadow: "0 10px 25px -5px rgba(255, 255, 255, 0.2)" }}
              whileTap={{ scale: 0.95 }}
              className="border-2 border-red-500 text-red-400 hover:bg-red-500 hover:text-white font-semibold py-4 px-10 rounded-full transition-all text-lg shadow-xl"
            >
              <div className="flex items-center">
                <Utensils className="w-5 h-5 mr-2" />
                Ver Menú
              </div>
            </motion.button>
          </motion.div>
        </motion.div>
      </section>

      {/* About Section - Quienes Somos */}
      <section ref={aboutRef} id="about" className="py-20 bg-gradient-to-b from-black to-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <motion.h2 variants={itemVariants} className="text-3xl md:text-4xl font-bold mb-4 text-red-400">
              <Users className="w-8 h-8 inline mr-3" />
              Quiénes Somos
            </motion.h2>
            <motion.p variants={itemVariants} className="text-gray-400 max-w-3xl mx-auto font-light text-lg">
              Descubre nuestra historia, valores y compromiso con la excelencia gastronómica
            </motion.p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div variants={itemVariants} className="space-y-8">
              <div className="bg-gradient-to-br from-gray-800 to-gray-900 p-8 rounded-2xl shadow-2xl border border-red-500/20">
                <div className="flex items-start mb-6">
                  <ChefHat className="text-red-500 w-10 h-10 mr-4" />
                  <div>
                    <h3 className="text-2xl font-bold mb-2 text-red-400">Nuestra Historia</h3>
                    <p className="text-gray-300 font-light leading-relaxed">
                      La Oveja Negra nació en Berja con la pasión de ofrecer una experiencia gastronómica auténtica. 
                      Combinamos la tradición andaluza con un toque moderno, creando un espacio donde la calidad, 
                      el trato cercano y el ambiente acogedor son nuestra seña de identidad.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-gray-800 to-gray-900 p-8 rounded-2xl shadow-2xl border border-red-500/20">
                <div className="flex items-start mb-6">
                  <Leaf className="text-red-500 w-10 h-10 mr-4" />
                  <div>
                    <h3 className="text-2xl font-bold mb-2 text-red-400">Nuestro Compromiso</h3>
                    <p className="text-gray-300 font-light leading-relaxed">
                      Trabajamos exclusivamente con productos locales y de temporada, apoyando a los productores 
                      de nuestra comarca. Cada plato es elaborado con mimo y dedicación, respetando las recetas 
                      tradicionales mientras innovamos para sorprender a nuestros clientes.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div variants={itemVariants} className="relative">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="https://berjadigital-b231.kxcdn.com/wp-content/uploads/2019/04/fachada-restaurante-oveja-negra.jpg"
                  alt="La Oveja Negra - Interior"
                  className="w-full h-96 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                <div className="absolute bottom-6 left-6 right-6">
                  <h3 className="text-2xl font-bold text-white mb-2">Más que un bar, una experiencia</h3>
                  <p className="text-gray-200 font-light">
                    Un espacio donde cada detalle cuenta y cada visita se convierte en un recuerdo inolvidable.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            <motion.div variants={itemVariants} className="text-center p-6 bg-gradient-to-b from-gray-800/50 to-gray-900/50 rounded-2xl border border-gray-700/50">
              <Award className="w-12 h-12 text-red-500 mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-3 text-red-400">Calidad Premium</h3>
              <p className="text-gray-400 font-light">
                Ingredientes seleccionados y recetas tradicionales elaboradas con el mayor cuidado.
              </p>
            </motion.div>
            <motion.div variants={itemVariants} className="text-center p-6 bg-gradient-to-b from-gray-800/50 to-gray-900/50 rounded-2xl border border-gray-700/50">
              <Users className="w-12 h-12 text-red-500 mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-3 text-red-400">Trato Cercano</h3>
              <p className="text-gray-400 font-light">
                Un equipo apasionado que se esfuerza por hacer que cada visita sea memorable.
              </p>
            </motion.div>
            <motion.div variants={itemVariants} className="text-center p-6 bg-gradient-to-b from-gray-800/50 to-gray-900/50 rounded-2xl border border-gray-700/50">
              <Leaf className="w-12 h-12 text-red-500 mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-3 text-red-400">Productos Locales</h3>
              <p className="text-gray-400 font-light">
                Apoyamos a los productores de nuestra tierra, garantizando frescura y sostenibilidad.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Gallery Section - Auto-scrolling to the right */}
      <section id="gallery" className="py-20 bg-gradient-to-b from-gray-900 to-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <motion.h2 variants={itemVariants} className="text-3xl md:text-4xl font-bold mb-4 text-red-400">
              <Camera className="w-8 h-8 inline mr-3" />
              Galería de Imágenes
            </motion.h2>
            <motion.p variants={itemVariants} className="text-gray-400 max-w-2xl mx-auto font-light">
              Descubre nuestro espacio a través de nuestras imágenes
            </motion.p>
          </motion.div>

          {/* Auto-scrolling gallery to the right */}
          <div className="overflow-hidden relative">
            <motion.div
              className="flex space-x-6"
              animate={{
                x: [0, -galleryImages.length * 320]
              }}
              transition={{
                x: {
                  repeat: Infinity,
                  repeatType: "loop",
                  duration: galleryImages.length * 6,
                  ease: "linear"
                }
              }}
            >
              {galleryImages.map((img, index) => (
                <motion.div
                  key={index}
                  className="w-72 h-64 overflow-hidden shadow-2xl flex-shrink-0 cursor-pointer relative group"
                  whileHover={{ scale: 1.03, y: -5 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => openImageModal(img)}
                >
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent z-10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  <img
                    src={img}
                    alt={`Gallery ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-red-500/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <Maximize2 className="w-8 h-8 text-white drop-shadow" />
                  </div>
                </motion.div>
              ))}
              {/* Duplicate images for seamless loop */}
              {galleryImages.map((img, index) => (
                <motion.div
                  key={`duplicate-${index}`}
                  className="w-72 h-64 overflow-hidden shadow-2xl flex-shrink-0 cursor-pointer relative group"
                  whileHover={{ scale: 1.03, y: -5 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => openImageModal(img)}
                >
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent z-10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  <img
                    src={img}
                    alt={`Gallery duplicate ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-red-500/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <Maximize2 className="w-8 h-8 text-white drop-shadow" />
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section ref={reviewsRef} id="reviews" className="py-20 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <motion.h2 variants={itemVariants} className="text-3xl md:text-4xl font-bold mb-4 text-red-400">
              <Quote className="w-8 h-8 inline mr-3" />
              Reseñas de Google
            </motion.h2>
            <motion.p variants={itemVariants} className="text-gray-400 max-w-2xl mx-auto font-light">
              Descubre lo que nuestros clientes dicen sobre nosotros
            </motion.p>
          </motion.div>

          <div className="max-w-4xl mx-auto">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeReview}
                initial={{ opacity: 0, x: 300, scale: 0.9 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: -300, scale: 0.9 }}
                transition={{ duration: 0.6, ease: "easeInOut" }}
                className="bg-gradient-to-br from-gray-900 to-gray-800 p-8 rounded-2xl shadow-2xl border border-red-500/20 backdrop-blur-sm"
              >
                <div className="flex items-start mb-6">
                  <div className="mr-6">
                    <div className="w-16 h-16 bg-gradient-to-br from-red-600 to-red-700 rounded-full flex items-center justify-center text-white font-bold text-xl shadow-lg">
                      {reviews[activeReview].name.charAt(0)}
                    </div>
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold mb-2">{reviews[activeReview].name}</h3>
                    <div className="flex items-center mt-2">
                      {renderStars(reviews[activeReview].rating)}
                      <span className="ml-3 text-sm text-gray-400">{reviews[activeReview].date}</span>
                    </div>
                    {reviews[activeReview].type && (
                      <span className="inline-block mt-2 text-xs bg-gradient-to-r from-red-600 to-red-700 text-white px-3 py-1.5 rounded-full font-medium">
                        {reviews[activeReview].type}
                      </span>
                    )}
                  </div>
                </div>

                <p className="text-gray-300 mb-8 leading-relaxed text-lg font-light">
                  {reviews[activeReview].text}
                </p>

                {reviews[activeReview].photos && reviews[activeReview].photos.length > 0 && (
                  <div className="grid grid-cols-2 gap-3 mb-6">
                    {reviews[activeReview].photos.slice(0, 2).map((photo, idx) => (
                      <motion.img
                        key={idx}
                        src={photo}
                        alt={`Review photo ${idx + 1}`}
                        className="w-full h-40 object-cover rounded-xl shadow-lg"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      />
                    ))}
                  </div>
                )}

                <div className="flex justify-between items-center pt-6 border-t border-gray-700/50">
                  <div className="flex space-x-6">
                    <motion.button
                      whileHover={{ scale: 1.1, color: likedReviews.has(reviews[activeReview].id) ? "#ef4444" : "#f87171" }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => toggleLike(reviews[activeReview].id)}
                      className="text-gray-400 transition-colors"
                    >
                      <Heart 
                        className={`w-6 h-6 ${likedReviews.has(reviews[activeReview].id) ? 'text-red-500 fill-red-500' : ''}`} 
                      />
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.1, color: "#f87171" }}
                      whileTap={{ scale: 0.9 }}
                      onClick={nextReview}
                      className="text-gray-400 transition-colors"
                    >
                      <ArrowRight className="w-6 h-6" />
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Hours Section */}
      <section ref={hoursRef} id="hours" className="py-20 bg-gradient-to-b from-gray-900 to-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <motion.h2 variants={itemVariants} className="text-3xl md:text-4xl font-bold mb-4 text-red-400">
              <Clock className="w-8 h-8 inline mr-3" />
              Horarios
            </motion.h2>
          </motion.div>

          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="bg-gradient-to-br from-gray-900 to-gray-800 p-8 rounded-2xl shadow-2xl border border-red-500/20 backdrop-blur-sm text-center"
            >
              {/* Status indicator */}
              <div className="mb-8">
                {isOpen ? (
                  <div className="inline-flex items-center px-6 py-3 rounded-full bg-green-600/20 text-green-400 border border-green-500/30 text-lg font-semibold">
                    <CheckCircle className="w-6 h-6 mr-2" />
                    Abierto ahora
                  </div>
                ) : (
                  <div className="inline-flex items-center px-6 py-3 rounded-full bg-red-600/20 text-red-400 border border-red-500/30 text-lg font-semibold">
                    <AlertTriangle className="w-6 h-6 mr-2" />
                    Cerrado
                  </div>
                )}
              </div>

              {/* Hours table */}
              <div className="space-y-4 text-lg">
                <div className="flex justify-between border-b border-gray-700/50 pb-3">
                  <span className="font-medium">Lunes</span>
                  <span className="font-bold text-red-400">Cerrado</span>
                </div>
                <div className="flex justify-between border-b border-gray-700/50 pb-3">
                  <span className="font-medium">Martes</span>
                  <span>8:00 - 17:00</span>
                </div>
                <div className="flex justify-between border-b border-gray-700/50 pb-3">
                  <span className="font-medium">Miércoles</span>
                  <span>8:00 - 17:00</span>
                </div>
                <div className="flex justify-between border-b border-gray-700/50 pb-3">
                  <span className="font-medium">Jueves</span>
                  <span>8:00 - 17:00</span>
                </div>
                <div className="flex justify-between border-b border-gray-700/50 pb-3">
                  <span className="font-medium">Viernes</span>
                  <span>8:00 - 17:00</span>
                </div>
                <div className="flex justify-between border-b border-gray-700/50 pb-3">
                  <span className="font-medium">Sábado</span>
                  <span>8:30 - 23:00</span>
                </div>
                <div className="flex justify-between pb-3">
                  <span className="font-medium">Domingo</span>
                  <span>8:30 - 17:00</span>
                </div>
              </div>

              <div className="mt-6 text-sm text-red-400 italic">
                *El horario podría cambiar durante fechas festivas
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section ref={contactRef} id="contact" className="py-20 bg-gradient-to-b from-gray-900 to-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <motion.h2 variants={itemVariants} className="text-3xl md:text-4xl font-bold mb-4 text-red-400">
              <MapPin className="w-8 h-8 inline mr-3" />
              Contacto
            </motion.h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <motion.div variants={itemVariants} className="space-y-10">
              <div className="flex items-start space-x-6">
                <MapPin className="text-red-500 w-10 h-10 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="text-2xl font-bold mb-2">Dirección</h3>
                  <p className="text-gray-400 text-lg font-light">Av. José Barrionuevo Peña, 22<br />04760 Berja, Almería</p>
                </div>
              </div>

              <div className="flex items-center space-x-6">
                <Phone className="text-red-500 w-10 h-10 flex-shrink-0" />
                <div>
                  <h3 className="text-2xl font-bold mb-2">Teléfono</h3>
                  <p className="text-gray-400 text-lg font-light">622 54 80 13</p>
                </div>
              </div>

              {/* Hours in contact section */}
              <div className="flex items-start space-x-6">
                <Clock className="text-red-500 w-10 h-10 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="text-2xl font-bold mb-4">Horarios</h3>
                  <div className="space-y-3 text-gray-400 font-light">
                    <div className="flex justify-between">
                      <span className="text-lg">Lunes</span>
                      <span className="text-lg font-bold">Cerrado</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-lg">Martes</span>
                      <span className="text-lg">8:00 - 17:00</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-lg">Miércoles</span>
                      <span className="text-lg">8:00 - 17:00</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-lg">Jueves</span>
                      <span className="text-lg">8:00 - 17:00</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-lg">Viernes</span>
                      <span className="text-lg">8:00 - 17:00</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-lg">Sábado</span>
                      <span className="text-lg">8:30 - 23:00</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-lg">Domingo</span>
                      <span className="text-lg">8:30 - 17:00</span>
                    </div>
                    <div className="text-sm text-red-400 mt-4 italic">
                      *El horario podría cambiar durante fechas festivas
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex space-x-8 pt-6">
                <motion.a
                  href={facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, color: "#ef4444" }}
                  whileTap={{ scale: 0.9 }}
                  className="text-gray-500 hover:text-red-500 transition-colors"
                >
                  <Facebook className="w-8 h-8" />
                </motion.a>
              </div>
            </motion.div>

            <motion.div variants={itemVariants} className="bg-transparent p-0 h-auto">
              <div className="text-center w-full">
                <h3 className="text-2xl font-bold mb-6">Ubicación</h3>
                
                {/* Map image with link */}
                <a 
                  href={mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full"
                >
                  <motion.img
                    src="https://www.google.com/maps/vt/data=Qv5cZ1nXm9ZAAvqE9ohxDHu9vS9L7qMGrE0q9Mzb9yK1Br5GeOzPgaDb4_9Vpb4zt7fspOP1fcBhwpNfanLK0rHtvijMs1Hv2uHz77G7aPNDuNGDNYHX8iK-s4L0b1x5Ddso0t1XWIYVcZV8afb0pzvnR6jQTCEDkA5Mv_6VQpoZ7PfW8tZAyeWV_dglFP4xhbgOvpjaH9om8V23naQlQAwbpW7MnuSbt31AWaDYLBux6v6ZOVbiDwM-c69j&w=228&h=80"
                    alt="Mapa de La Oveja Negra"
                    className="w-full h-64 object-cover rounded-2xl cursor-pointer hover:opacity-90 transition-opacity shadow-2xl"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  />
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black py-12 border-t border-red-600/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex justify-center mb-6"
          >
            <img 
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSfgwZ1AIQN5GhwA8szrNqnLEki1sDe6RVrkQ&s" 
              alt="La Oveja Negra Logo"
              className="w-16 h-16"
            />
          </motion.div>
          <p className="text-gray-400 text-lg font-light">
            © {new Date().getFullYear()} La Oveja Negra. Todos los derechos reservados.
          </p>
          <p className="text-sm text-gray-500 mt-2 font-light">
            Calle Av. José Barrionuevo Peña, 22, 04760 Berja, Almería
          </p>
        </div>
      </footer>

      {/* Menu Modal */}
      <AnimatePresence>
        {isMenuModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4 backdrop-blur-sm"
            onClick={() => setIsMenuModalOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0, y: 50 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.8, opacity: 0, y: 50 }}
              className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-6 max-w-4xl w-full max-h-[90vh] overflow-y-auto border border-red-500/30 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-3xl font-bold text-red-400 tracking-wide flex items-center">
                  <Utensils className="w-8 h-8 mr-3" />
                  Nuestro Menú
                </h2>
                <motion.button
                  whileHover={{ scale: 1.1, backgroundColor: 'rgba(255, 255, 255, 0.1)' }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setIsMenuModalOpen(false)}
                  className="text-gray-500 hover:text-red-500 transition-colors p-2 rounded-full hover:bg-gray-800"
                >
                  <X className="w-6 h-6" />
                </motion.button>
              </div>
              
              {/* Search Input in Menu Modal */}
              <div className="relative mb-6">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Buscar en el menú..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 pr-4 py-3 bg-gray-800/50 border border-gray-700 rounded-full text-white placeholder-gray-400 focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-500/30 transition-all w-full text-lg"
                />
              </div>
              
              <div className="space-y-6">
                {Object.entries(filteredMenuItems()).map(([category, items]) => (
                  <motion.div
                    key={category}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                    className="bg-gray-800/50 rounded-xl p-4 border border-gray-700/50"
                  >
                    <motion.button
                      whileHover={{ backgroundColor: 'rgba(255, 255, 255, 0.05)' }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => toggleCategory(category)}
                      className="flex justify-between items-center w-full text-left p-2 rounded-lg"
                    >
                      <h3 className="text-xl font-bold text-red-400 mb-2">
                        {category}
                      </h3>
                      {expandedCategory === category ? (
                        <Minus className="w-5 h-5 text-red-500" />
                      ) : (
                        <Plus className="w-5 h-5 text-red-500" />
                      )}
                    </motion.button>
                    
                    <AnimatePresence>
                      {expandedCategory === category && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          className="overflow-hidden"
                        >
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-3">
                            {items.map((item, index) => (
                              <motion.div
                                key={index}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: index * 0.05 }}
                                className="bg-gradient-to-r from-gray-800/50 to-gray-700/50 p-3 rounded-lg hover:from-gray-700/50 hover:to-gray-600/50 transition-all border border-gray-600/30"
                              >
                                <span className="text-white font-medium">{item}</span>
                              </motion.div>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                ))}
                
                {searchQuery.trim() && Object.keys(filteredMenuItems()).length === 0 && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center py-8 text-gray-400"
                  >
                    <Award className="w-12 h-12 mx-auto mb-4 text-gray-600" />
                    <p className="text-lg">No se encontraron platos que coincidan con "{searchQuery}"</p>
                    <p className="text-sm mt-2">Prueba con otra búsqueda</p>
                  </motion.div>
                )}
              </div>
              
              <div className="mt-8 text-center">
                <motion.a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.05, boxShadow: "0 10px 25px -5px rgba(239, 68, 68, 0.5)" }}
                  whileTap={{ scale: 0.95 }}
                  className="inline-block bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-semibold py-3 px-8 rounded-full transition-all"
                >
                  <div className="flex items-center justify-center">
                    <Phone className="w-5 h-5 mr-2" />
                    Reservar Mesa Ahora
                  </div>
                </motion.a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Image Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4 backdrop-blur-sm"
            onClick={closeImageModal}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="relative max-w-6xl max-h-[90vh] bg-black/20 backdrop-blur-sm rounded-2xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={selectedImage}
                alt="Galería ampliada"
                className="max-w-full max-h-full object-contain"
              />
              <motion.button
                whileHover={{ backgroundColor: 'rgba(255, 255, 255, 0.2)' }}
                whileTap={{ scale: 0.9 }}
                onClick={closeImageModal}
                className="absolute top-4 right-4 text-white hover:text-red-400 p-2 bg-black/50 rounded-full backdrop-blur-sm"
              >
                <X className="w-6 h-6" />
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default App;
