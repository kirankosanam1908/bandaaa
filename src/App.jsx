import React, { useState, useEffect } from 'react';
import { Heart, Star, Sparkles, ChevronLeft, ChevronRight, Gift, Crown, X, ZoomIn } from 'lucide-react';

const App = () => {
  const [currentImage, setCurrentImage] = useState(0);
  const [showApology, setShowApology] = useState(true);
  const [showSurprise, setShowSurprise] = useState(false);
  const [showImageModal, setShowImageModal] = useState(false);
  const [hearts, setHearts] = useState([]);
  const [starAnimation, setStarAnimation] = useState(false);
  const [revealedCards, setRevealedCards] = useState(new Set());
  const [apologyAccepted, setApologyAccepted] = useState(false);
  const [imageLoading, setImageLoading] = useState(true);
  const [touchStart, setTouchStart] = useState({ x: 0, y: 0 });
  const [touchEnd, setTouchEnd] = useState({ x: 0, y: 0 });
  
  // Replace these with your actual image paths
  const images = [
    '/image-1.jpg',
    '/image-2.jpg',
    '/image-3.jpg',
    '/image-4.jpg',
    '/image-5.jpg',
    '/image-6.jpg',
    '/image-7.jpg',
    '/image-8.jpg',
    '/image-9.jpg',
    '/image-10.jpg',
  ];

  // Initial apology message
  const apologyMessage = {
    title: "My Dear Banda... 💙",
    content: `Indaka Ala cheppakunda vadilesa... Room ki vachaka chala ibbandhi ga anipinchindhi....

Antha manchiga cheppev nv... But disappointment tho pampincha... 

I am really very very sorry for that...

Nee feelings hurt chesanu. Nuvvu antha love tho, care tho matladuthunappudu nenu proper ga respond avvaledu.

Please forgive me, my Darlingsssss... 💙`,
  };

  // Surprise message after apology is accepted
  const surpriseMessage = {
    title: "To My Home, My Everything 💙",
    content: `My Dearest Darlingsssss,

Thank you for your beautiful heart that knows how to forgive. You are truly my girl, my cute Banda, my sweet Harsss, my hot Bakkoda, my darling baby... but above all, you are my Darlingsssss.

Neetho commit aina tarvatha... Ee 6 months chala ante chala baaga anipinchai... 
Some ni8s chala mamchiga end ayyai... Some ni8s dull ga end ayyai... 
But neetho time spend cheyyalanna hope matram inka perugutune undhi... 

Nee daggara vache comfort feeling... Adhoka heaven... Like Nenu naalaaga undipovachu... Ee good morning lu, good night lu, happy birthday lu ivi anni naa style kaadu anukunna... But neeku cheptunte oka satisfaction vastundhi... 

Manaki chala godavalu avtai.. ego lu full ga untai.. but fact entante vaatiki activation time chala tkva untadhi.. max one day untai.. tarvatha automatic ga iddaram love u lu cheppeskuntam.. manchiga anni matladeskuntam... chudu entha bagundho idhi talachukunte...

Day antha aipoyaka... Ela ayyindhi nee day ani start chestam.. Edho oka diary lo raasukunnatu antha cheppeskuntam... Nv naa kanna baaga cheptav le.. Mana life lo idhi oka daily routine aipoindhi... Ee process inko 80 years daaka continue aipovali... 

Nee love nannu chala baaga marchindhi ra.. Patience perigindhi.. Calmness njoy chestunna.. Mental stability perigindhi,,, ila chepkunte inka chalane unnai le... Because of u I became a better version..

Nenu chala sarlu cheppa and ipdu kuda cheptunna... Nenu chala ante chala special... Because nv naatho unnav.. Life motham naathone untav.. 

Ur persence makes me happy
Ur activeness makes me crazy

Final ga neekosam describe cheyalante... ur my peace, ur my soul, ur my comfort zone
Forever and Always Yours 💙✨`,
    ps: "Darlingsssss, you are my yesterday, my today, my tomorrow, and my forever. I love you beyond words, beyond time, beyond everything! 👑💙🌟"
  };

  // Touch handlers for swipe gestures
  const handleTouchStart = (e) => {
    setTouchStart({
      x: e.touches[0].clientX,
      y: e.touches[0].clientY
    });
  };

  const handleTouchMove = (e) => {
    setTouchEnd({
      x: e.touches[0].clientX,
      y: e.touches[0].clientY
    });
  };

  const handleTouchEnd = () => {
    if (!touchStart.x || !touchEnd.x) return;
    
    const distance = touchStart.x - touchEnd.x;
    const isLeftSwipe = distance > 50;
    const isRightSwipe = distance < -50;
    const isVerticalSwipe = Math.abs(touchStart.y - touchEnd.y) > Math.abs(distance);
    
    if (!isVerticalSwipe) {
      if (isLeftSwipe) {
        nextImage();
      }
      if (isRightSwipe) {
        prevImage();
      }
    }
  };

  // Create floating hearts effect
  useEffect(() => {
    if (!showApology) {
      const interval = setInterval(() => {
        const newHeart = {
          id: Date.now() + Math.random(),
          left: Math.random() * 100,
          animationDuration: 3 + Math.random() * 2
        };
        setHearts(prev => [...prev, newHeart]);
        
        setTimeout(() => {
          setHearts(prev => prev.filter(h => h.id !== newHeart.id));
        }, 5000);
      }, 2000);

      return () => clearInterval(interval);
    }
  }, [showApology]);

  // Preload images
  useEffect(() => {
    images.forEach(src => {
      const img = new Image();
      img.src = src;
    });
  }, []);

  const nextImage = () => {
    setImageLoading(true);
    setStarAnimation(true);
    setTimeout(() => setStarAnimation(false), 600);
    setCurrentImage((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    setImageLoading(true);
    setStarAnimation(true);
    setTimeout(() => setStarAnimation(false), 600);
    setCurrentImage((prev) => (prev - 1 + images.length) % images.length);
  };

  const handleCardClick = (index) => {
    setRevealedCards(prev => new Set(prev).add(index));
    setCurrentImage(index);
    setImageLoading(true);
    
    if (revealedCards.size === images.length - 1) {
      setTimeout(() => setShowSurprise(true), 500);
    }
  };

  const acceptApology = () => {
    setApologyAccepted(true);
    setTimeout(() => {
      setShowApology(false);
    }, 1000);
  };

  const handleImageLoad = () => {
    setImageLoading(false);
  };

  // Initial Apology Screen
  if (showApology) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-600 to-blue-900 flex items-center justify-center p-3 sm:p-4 relative overflow-hidden">
        {/* Floating sparkles background */}
        <div className="absolute inset-0">
          {[...Array(15)].map((_, i) => (
            <div
              key={i}
              className="absolute animate-pulse"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 2}s`
              }}
            >
              <Sparkles className="text-white/30" size={12 + Math.random() * 8} />
            </div>
          ))}
        </div>

        <div className="bg-white/95 backdrop-blur-lg rounded-2xl sm:rounded-3xl max-w-sm sm:max-w-2xl w-full shadow-2xl border border-white/20 relative z-10 mx-2">
          <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white p-4 sm:p-8 rounded-t-2xl sm:rounded-t-3xl">
            <div className="text-center">
              <Crown className="mx-auto mb-3 sm:mb-4 text-yellow-300" size={36} />
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-2 leading-tight">{apologyMessage.title}</h1>
              <div className="flex justify-center items-center gap-2">
                <Heart className="fill-white text-white animate-pulse" size={18} />
                <Star className="fill-yellow-300 text-yellow-300 animate-pulse" size={18} />
                <Heart className="fill-white text-white animate-pulse" size={18} />
              </div>
            </div>
          </div>
          
          <div className="p-4 sm:p-8">
            <div className="prose prose-gray max-w-none mb-6 sm:mb-8">
              {apologyMessage.content.split('\n').map((paragraph, i) => (
                paragraph.trim() && (
                  <p key={i} className="mb-3 sm:mb-4 text-gray-700 leading-relaxed text-sm sm:text-lg">
                    {paragraph}
                  </p>
                )
              ))}
            </div>
            
            {!apologyAccepted ? (
              <div className="text-center">
                <button
                  onClick={acceptApology}
                  className="bg-gradient-to-r from-blue-600 to-blue-800 text-white px-6 sm:px-12 py-3 sm:py-4 rounded-full font-bold text-lg sm:text-xl shadow-xl transform transition-all hover:scale-105 hover:shadow-2xl hover:from-blue-700 hover:to-blue-900 mb-3 sm:mb-4 w-full sm:w-auto"
                >
                  <span className="flex items-center justify-center gap-2 sm:gap-3">
                    <Heart className="fill-white" size={20} />
                    Apology Accepted
                    <Heart className="fill-white" size={20} />
                  </span>
                </button>
                <p className="text-blue-600 font-semibold text-sm sm:text-lg animate-pulse px-2">
                  "Apology accept chesthe neeku oka surprise undhi" 🎁
                </p>
              </div>
            ) : (
              <div className="text-center">
                <div className="inline-flex items-center gap-2 bg-green-100 text-green-800 px-4 sm:px-6 py-2 sm:py-3 rounded-full font-semibold text-sm sm:text-lg mb-3 sm:mb-4">
                  <Heart className="fill-green-600 text-green-600" size={18} />
                  Thank you for forgiving me! 💙
                  <Heart className="fill-green-600 text-green-600" size={18} />
                </div>
                <p className="text-blue-600 font-semibold animate-bounce text-sm sm:text-base">
                  Preparing your surprise... ✨
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50 overflow-hidden relative">
      {/* Floating Hearts Background */}
      {hearts.map(heart => (
        <div
          key={heart.id}
          className="absolute animate-float opacity-70 pointer-events-none z-0"
          style={{
            left: `${heart.left}%`,
            animation: `float ${heart.animationDuration}s ease-in-out infinite`,
            bottom: '-50px',
          }}
        >
          <Heart className="text-blue-500 fill-blue-500" size={16} />
        </div>
      ))}

      {/* Header */}
      <div className="text-center py-4 sm:py-8 px-3 sm:px-4 relative z-10">
        <div className="flex justify-center items-center gap-2 sm:gap-3 mb-3 sm:mb-4">
          <Crown className="text-blue-600" size={24} />
          <h1 className="text-2xl sm:text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-blue-800 leading-tight">
            Our Royal Love Story
          </h1>
          <Crown className="text-blue-600" size={24} />
        </div>
        <div className="flex justify-center items-center gap-2 mt-2">
          <Sparkles className="text-blue-400 animate-spin-slow" size={20} />
          <p className="text-blue-600 font-medium text-sm sm:text-base px-2 text-center">
            Tap the royal cards below to reveal our precious memories
          </p>
          <Sparkles className="text-blue-400 animate-spin-slow" size={20} />
        </div>
      </div>

      {/* Main Photo Display */}
      <div className="max-w-xs sm:max-w-lg mx-auto px-3 sm:px-4 mb-8 sm:mb-12">
        <div className="relative group">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-blue-600 rounded-2xl sm:rounded-3xl blur-xl sm:blur-2xl opacity-30 group-hover:opacity-50 transition-opacity"></div>
          <div className="relative bg-white rounded-2xl sm:rounded-3xl shadow-2xl overflow-hidden transform transition-all duration-300 hover:scale-105 border-2 sm:border-4 border-blue-100">
            {/* Image Container */}
            <div 
              className="relative h-80 sm:h-96 md:h-[500px] bg-gradient-to-br from-blue-50 to-white flex items-center justify-center cursor-pointer"
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleTouchEnd}
              onClick={() => setShowImageModal(true)}
            >
              {/* Loading indicator */}
              {imageLoading && (
                <div className="absolute inset-0 flex items-center justify-center z-10 bg-gradient-to-br from-blue-50 to-white">
                  <div className="flex flex-col items-center gap-3">
                    <div className="animate-spin">
                      <Heart className="text-blue-500 fill-blue-500" size={32} />
                    </div>
                    <p className="text-blue-600 font-medium">Loading memory...</p>
                  </div>
                </div>
              )}
              
              {/* Star animation overlay */}
              {starAnimation && (
                <div className="absolute inset-0 flex items-center justify-center z-20">
                  <Star className="text-blue-500 fill-blue-500 animate-ping" size={48} />
                </div>
              )}
              
              {/* Main Image */}
              <img
                src={images[currentImage]}
                alt={`Memory ${currentImage + 1}`}
                className={`w-full h-full object-cover object-center transition-all duration-500 ${imageLoading ? 'opacity-0' : 'opacity-100'}`}
                onLoad={handleImageLoad}
                onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.nextSibling.style.display = 'flex';
                  setImageLoading(false);
                }}
                style={{
                  objectPosition: 'center center',
                }}
              />
              
              {/* Placeholder for missing images */}
              <div className="hidden w-full h-full items-center justify-center flex-col gap-4 text-blue-400 bg-gradient-to-br from-blue-50 to-blue-100">
                <Heart size={60} className="text-blue-300" />
                <p className="text-center px-4 text-lg sm:text-xl font-semibold text-blue-600">
                  Beautiful Memory #{currentImage + 1}
                </p>
                <p className="text-center px-4 text-sm text-blue-500">
                  Add your photo: {images[currentImage]}
                </p>
              </div>
              
              {/* Zoom indicator */}
              <div className="absolute top-3 right-3 bg-white/90 p-2 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity">
                <ZoomIn className="text-blue-600" size={16} />
              </div>
              
              {/* Navigation Buttons */}
              <button
                onClick={(e) => { e.stopPropagation(); prevImage(); }}
                className="absolute left-2 sm:left-3 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white p-2 sm:p-3 rounded-full shadow-xl transition-all hover:scale-110 border border-blue-200 z-30"
              >
                <ChevronLeft className="text-blue-600" size={20} />
              </button>
              <button
                onClick={(e) => { e.stopPropagation(); nextImage(); }}
                className="absolute right-2 sm:right-3 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white p-2 sm:p-3 rounded-full shadow-xl transition-all hover:scale-110 border border-blue-200 z-30"
              >
                <ChevronRight className="text-blue-600" size={20} />
              </button>
              
              {/* Swipe hint for mobile */}
              <div className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-white/90 px-3 py-1 rounded-full text-xs text-blue-600 font-medium sm:hidden">
                Swipe to navigate
              </div>
            </div>
            
            {/* Photo Counter */}
            <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-3 sm:py-4 px-4 sm:px-6 text-center">
              <div className="flex justify-center items-center gap-2 mb-2">
                <Crown className="text-yellow-300" size={18} />
                <p className="text-base sm:text-lg font-bold">
                  Royal Memory {currentImage + 1} of {images.length}
                </p>
                <Crown className="text-yellow-300" size={18} />
              </div>
              <div className="flex justify-center gap-1 sm:gap-2 mt-2">
                {images.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => {
                      setCurrentImage(index);
                      setImageLoading(true);
                    }}
                    className={`h-2 rounded-full transition-all cursor-pointer ${
                      index === currentImage ? 'bg-yellow-300 w-6 sm:w-8' : 'bg-white/50 w-2 hover:bg-white/70'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Memory Cards Grid */}
      <div className="max-w-6xl mx-auto px-3 sm:px-4 pb-8 sm:pb-12">
        <h2 className="text-center text-xl sm:text-2xl font-bold text-blue-800 mb-4 sm:mb-6 flex items-center justify-center gap-2 sm:gap-3 leading-tight px-2">
          <Heart className="fill-blue-600 text-blue-600 flex-shrink-0" size={24} />
          <span className="text-center">Our Beautiful Journey Together, Darlingsssss</span>
          <Heart className="fill-blue-600 text-blue-600 flex-shrink-0" size={24} />
        </h2>
        
        {/* Responsive grid */}
        <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-5 gap-2 sm:gap-3 md:gap-4">
          {images.map((img, index) => (
            <div
              key={index}
              onClick={() => handleCardClick(index)}
              className={`relative aspect-square rounded-lg sm:rounded-xl overflow-hidden cursor-pointer transform transition-all duration-300 hover:scale-105 sm:hover:scale-110 shadow-lg active:scale-95 ${
                revealedCards.has(index) ? 'ring-2 sm:ring-4 ring-blue-400 shadow-xl' : 'hover:shadow-xl'
              }`}
            >
              {revealedCards.has(index) ? (
                <img
                  src={img}
                  alt={`Memory ${index + 1}`}
                  className="w-full h-full object-cover object-center"
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.nextSibling.style.display = 'flex';
                  }}
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center relative overflow-hidden">
                  <Gift className="text-white z-10" size={24} />
                  <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent"></div>
                </div>
              )}
              <div className="hidden w-full h-full bg-gradient-to-br from-blue-100 to-white items-center justify-center flex-col gap-1">
                <Heart className="text-blue-400 fill-blue-400" size={20} />
                <span className="text-xs text-blue-600 font-medium">#{index + 1}</span>
              </div>
            </div>
          ))}
        </div>
        
        {revealedCards.size === images.length && (
          <button
            onClick={() => setShowSurprise(true)}
            className="mt-6 sm:mt-8 mx-auto block bg-gradient-to-r from-blue-600 to-blue-800 text-white px-6 sm:px-10 py-3 sm:py-4 rounded-full font-bold text-lg sm:text-xl shadow-xl transform transition-all hover:scale-105 hover:shadow-2xl animate-bounce w-full sm:w-auto"
          >
            <span className="flex items-center justify-center gap-2 sm:gap-3">
              <Crown className="text-yellow-300" size={20} />
              You've unlocked your royal surprise!
              <Crown className="text-yellow-300" size={20} />
            </span>
          </button>
        )}
      </div>

      {/* Image Modal for full view */}
      {showImageModal && (
        <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-2 animate-fadeIn">
          <div className="relative max-w-full max-h-full">
            <button
              onClick={() => setShowImageModal(false)}
              className="absolute -top-2 -right-2 sm:top-4 sm:right-4 z-60 bg-white/90 hover:bg-white p-2 rounded-full shadow-xl transition-all hover:scale-110"
            >
              <X className="text-gray-700" size={20} />
            </button>
            <img
              src={images[currentImage]}
              alt={`Memory ${currentImage + 1} - Full View`}
              className="max-w-full max-h-[90vh] object-contain rounded-lg shadow-2xl"
              onError={(e) => {
                e.target.style.display = 'none';
                e.target.nextSibling.style.display = 'flex';
              }}
            />
            <div className="hidden w-80 h-80 bg-gradient-to-br from-blue-100 to-white items-center justify-center flex-col gap-4 rounded-lg">
              <Heart className="text-blue-400 fill-blue-400" size={60} />
              <p className="text-blue-600 font-semibold text-center">
                Beautiful Memory #{currentImage + 1}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Special Surprise Message Modal */}
      {showSurprise && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-lg z-50 flex items-center justify-center p-2 sm:p-4 animate-fadeIn">
          {/* Magical background effects */}
          <div className="absolute inset-0">
            {[...Array(30)].map((_, i) => (
              <div
                key={i}
                className="absolute animate-twinkle"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  animationDelay: `${Math.random() * 3}s`,
                  animationDuration: `${2 + Math.random() * 2}s`
                }}
              >
                <Sparkles className="text-blue-300/60" size={8 + Math.random() * 12} />
              </div>
            ))}
          </div>
          
          <div className="bg-white/95 backdrop-blur-xl rounded-2xl sm:rounded-3xl max-w-sm sm:max-w-2xl w-full max-h-[95vh] overflow-y-auto shadow-2xl transform animate-modalOpen border-2 sm:border-4 border-blue-200/50 relative z-10 mx-2">
            {/* Glowing border effect */}
            <div className="absolute inset-0 rounded-2xl sm:rounded-3xl bg-gradient-to-r from-blue-400 via-purple-400 to-blue-400 opacity-30 blur-lg animate-pulse"></div>
            
            <div className="relative bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 text-white p-4 sm:p-8 rounded-t-2xl sm:rounded-t-3xl overflow-hidden">
              {/* Animated background pattern */}
              <div className="absolute inset-0 opacity-10">
                {[...Array(15)].map((_, i) => (
                  <Heart 
                    key={i}
                    className="absolute animate-float-slow fill-white" 
                    size={15 + Math.random() * 20}
                    style={{
                      left: `${Math.random() * 100}%`,
                      top: `${Math.random() * 100}%`,
                      animationDelay: `${Math.random() * 5}s`
                    }}
                  />
                ))}
              </div>
              
              <div className="relative z-10 text-center">
                <div className="mb-3 sm:mb-4 flex justify-center">
                  <div className="relative">
                    <Crown className="text-yellow-300 animate-bounce" size={32} />
                    <div className="absolute inset-0 animate-ping">
                      <Crown className="text-yellow-200/50" size={32} />
                    </div>
                  </div>
                </div>
                <h2 className="text-lg sm:text-2xl lg:text-3xl font-bold leading-tight">
                  {surpriseMessage.title}
                </h2>
                <div className="flex justify-center items-center gap-2 mt-2 sm:mt-3">
                  <Sparkles className="text-yellow-300 animate-spin-slow" size={16} />
                  <div className="h-px bg-gradient-to-r from-transparent via-white to-transparent flex-1"></div>
                  <Sparkles className="text-yellow-300 animate-spin-slow" size={16} />
                </div>
              </div>
            </div>
            
            <div className="relative p-4 sm:p-8 bg-gradient-to-b from-white to-blue-50/30">
              {/* Floating hearts in content area */}
              <div className="absolute inset-0 pointer-events-none">
                {[...Array(6)].map((_, i) => (
                  <Heart 
                    key={i}
                    className="absolute text-blue-200/20 fill-blue-200/20 animate-float-gentle" 
                    size={12 + Math.random() * 20}
                    style={{
                      left: `${10 + Math.random() * 80}%`,
                      top: `${10 + Math.random() * 80}%`,
                      animationDelay: `${Math.random() * 4}s`,
                      animationDuration: `${8 + Math.random() * 4}s`
                    }}
                  />
                ))}
              </div>
              
              <div className="prose prose-gray max-w-none relative z-10">
                {surpriseMessage.content.split('\n').map((paragraph, i) => (
                  paragraph.trim() && (
                    <p key={i} className="mb-3 sm:mb-4 lg:mb-5 text-gray-700 leading-relaxed text-sm sm:text-base lg:text-lg font-medium">
                      {paragraph}
                    </p>
                  )
                ))}
                
                {/* Beautiful P.S. section */}
                <div className="relative mt-4 sm:mt-6 lg:mt-8 p-3 sm:p-4 lg:p-6 bg-gradient-to-r from-blue-50 via-white to-blue-50 rounded-xl sm:rounded-2xl border border-blue-200/50 overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-100/20 via-purple-100/20 to-blue-100/20 animate-pulse"></div>
                  <div className="relative z-10">
                    <div className="flex justify-center mb-2 sm:mb-3">
                      <div className="flex items-center gap-2">
                        <Star className="text-blue-500 fill-blue-500 animate-pulse" size={14} />
                        <Crown className="text-blue-600 animate-bounce" size={18} />
                        <Star className="text-blue-500 fill-blue-500 animate-pulse" size={14} />
                      </div>
                    </div>
                    <p className="text-center text-blue-600 font-bold text-sm sm:text-base lg:text-xl leading-relaxed">
                      {surpriseMessage.ps}
                    </p>
                  </div>
                </div>
              </div>
              
              {/* Close button with enhanced styling */}
              <div className="relative z-10 mt-4 sm:mt-6 lg:mt-8">
                <button
                  onClick={() => setShowSurprise(false)}
                  className="w-full bg-gradient-to-r from-blue-600 via-blue-700 to-blue-800 text-white py-3 sm:py-4 rounded-full font-bold text-sm sm:text-base lg:text-xl shadow-2xl transform transition-all duration-300 hover:scale-105 hover:shadow-blue-500/50 hover:from-blue-700 hover:via-blue-800 hover:to-blue-900 relative overflow-hidden group"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
                  <span className="relative flex items-center justify-center gap-2 sm:gap-3">
                    <Heart className="fill-white animate-pulse" size={18} />
                    <span>Close with Love 💙</span>
                    <Heart className="fill-white animate-pulse" size={18} />
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        @keyframes float {
          0% {
            transform: translateY(0) rotate(0deg);
            opacity: 0;
          }
          10% {
            opacity: 0.7;
          }
          100% {
            transform: translateY(-100vh) rotate(360deg);
            opacity: 0;
          }
        }
        
        @keyframes fadeIn {
          from {
            opacity: 0;
            backdrop-filter: blur(0px);
          }
          to {
            opacity: 1;
            backdrop-filter: blur(12px);
          }
        }
        
        @keyframes slideUp {
          from {
            transform: translateY(100px);
            opacity: 0;
          }
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }
        
        @keyframes modalOpen {
          0% {
            transform: scale(0.5) rotate(-5deg);
            opacity: 0;
          }
          50% {
            transform: scale(1.05) rotate(1deg);
          }
          100% {
            transform: scale(1) rotate(0deg);
            opacity: 1;
          }
        }
        
        @keyframes twinkle {
          0%, 100% {
            opacity: 0;
            transform: scale(0.5) rotate(0deg);
          }
          50% {
            opacity: 1;
            transform: scale(1) rotate(180deg);
          }
        }
        
        @keyframes float-slow {
          0%, 100% {
            transform: translateY(0) rotate(0deg);
          }
          50% {
            transform: translateY(-20px) rotate(180deg);
          }
        }
        
        @keyframes float-gentle {
          0%, 100% {
            transform: translateY(0) translateX(0) scale(1);
            opacity: 0.3;
          }
          33% {
            transform: translateY(-10px) translateX(5px) scale(1.1);
            opacity: 0.6;
          }
          66% {
            transform: translateY(-5px) translateX(-5px) scale(0.9);
            opacity: 0.4;
          }
        }
        
        @keyframes spin-slow {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
        
        .animate-fadeIn {
          animation: fadeIn 0.6s ease-out;
        }
        
        .animate-slideUp {
          animation: slideUp 0.5s ease-out;
        }
        
        .animate-modalOpen {
          animation: modalOpen 0.8s cubic-bezier(0.34, 1.56, 0.64, 1);
        }
        
        .animate-twinkle {
          animation: twinkle 2s ease-in-out infinite;
        }
        
        .animate-float-slow {
          animation: float-slow 6s ease-in-out infinite;
        }
        
        .animate-float-gentle {
          animation: float-gentle 8s ease-in-out infinite;
        }
        
        .animate-spin-slow {
          animation: spin-slow 4s linear infinite;
        }
        
        /* Mobile optimizations */
        @media (max-width: 640px) {
          .animate-modalOpen {
            animation: modalOpen 1s cubic-bezier(0.34, 1.56, 0.64, 1);
          }
          
          /* Better touch targets */
          button {
            min-height: 44px;
          }
          
          /* Prevent zoom on input focus */
          input, select, textarea {
            font-size: 16px;
          }
          
          /* Smooth scrolling */
          html {
            scroll-behavior: smooth;
            -webkit-overflow-scrolling: touch;
          }
          
          /* Improve tap highlighting */
          * {
            -webkit-tap-highlight-color: transparent;
          }
          
          /* Better button press feedback */
          button:active, .cursor-pointer:active {
            transform: scale(0.95);
            transition: transform 0.1s ease;
          }
        }
        
        /* Better image loading states */
        img {
          transition: opacity 0.3s ease-in-out;
        }
        
        /* Optimized animations for mobile */
        @media (prefers-reduced-motion: reduce) {
          * {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.01ms !important;
          }
        }
        
        /* Custom scrollbar for modal */
        .overflow-y-auto::-webkit-scrollbar {
          width: 6px;
        }
        
        .overflow-y-auto::-webkit-scrollbar-track {
          background: rgba(59, 130, 246, 0.1);
          border-radius: 10px;
        }
        
        .overflow-y-auto::-webkit-scrollbar-thumb {
          background: rgba(59, 130, 246, 0.5);
          border-radius: 10px;
        }
        
        .overflow-y-auto::-webkit-scrollbar-thumb:hover {
          background: rgba(59, 130, 246, 0.7);
        }
        
        /* Image aspect ratio maintenance */
        .aspect-square {
          aspect-ratio: 1;
        }
        
        /* Better focus states for accessibility */
        button:focus-visible, .cursor-pointer:focus-visible {
          outline: 2px solid #3b82f6;
          outline-offset: 2px;
        }
        
        /* Performance optimizations */
        .transform {
          will-change: transform;
        }
        
        .animate-pulse, .animate-bounce, .animate-spin {
          will-change: transform, opacity;
        }
        
        /* Better text rendering on mobile */
        body {
          -webkit-font-smoothing: antialiased;
          -moz-osx-font-smoothing: grayscale;
          text-rendering: optimizeLegibility;
        }
      `}</style>
    </div>
  );
};

export default App; 