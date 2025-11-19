import React, { useState, useRef } from 'react';
import { AspectRatio, Country, Activity, Mood } from '../types';
import { COUNTRIES, MOODS } from '../data/destinations';
import { generateAdventureImage, editAdventureImage, generateCreativePrompt } from '../services/geminiService';
import { Camera, Image as ImageIcon, Sparkles, Wand2, Plane, Heart, Shuffle, Download, Share2, Twitter, Instagram, BookOpen, ArrowLeft, ChevronLeft, ChevronRight, Stars } from 'lucide-react';

const AdventureCreator: React.FC = () => {
  const [selectedCountry, setSelectedCountry] = useState<Country | null>(null);
  const [selectedActivity, setSelectedActivity] = useState<Activity | null>(null);
  const [selectedMood, setSelectedMood] = useState<Mood>('All');
  
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [uploadedMimeType, setUploadedMimeType] = useState<string>('');
  const [aspectRatio, setAspectRatio] = useState<AspectRatio>(AspectRatio.SQUARE);
  
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [customPrompt, setCustomPrompt] = useState('');
  const [isGeneratingPrompt, setIsGeneratingPrompt] = useState(false);
  
  const [passport, setPassport] = useState<string[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const moodScrollRef = useRef<HTMLDivElement>(null);

  // --- Sound Effect ---
  const playClickSound = () => {
    // Placeholder for click sound
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setUploadedImage(reader.result as string);
        setUploadedMimeType(file.type);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAutoPrompt = async () => {
    setIsGeneratingPrompt(true);
    setSelectedActivity(null);
    playClickSound();
    try {
      const prompt = await generateCreativePrompt();
      setCustomPrompt(prompt);
    } catch (e) {
      console.error(e);
    } finally {
      setIsGeneratingPrompt(false);
    }
  };

  const handleRandomize = () => {
    playClickSound();
    const allCountries = COUNTRIES;
    const randomCountry = allCountries[Math.floor(Math.random() * allCountries.length)];
    const randomActivity = randomCountry.activities[Math.floor(Math.random() * randomCountry.activities.length)];
    
    setSelectedCountry(randomCountry);
    setSelectedActivity(randomActivity);
    setCustomPrompt('');
  };

  const scrollMoods = (direction: 'left' | 'right') => {
    playClickSound();
    if (moodScrollRef.current) {
      const scrollAmount = 200;
      moodScrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  const handleGenerate = async () => {
    playClickSound();
    setLoading(true);
    setError(null);
    setGeneratedImage(null);

    try {
      const activityPrompt = selectedActivity ? selectedActivity.prompt : '';
      const userPrompt = customPrompt.trim();
      
      const finalPrompt = userPrompt && activityPrompt 
        ? `${activityPrompt}. Also: ${userPrompt}`
        : userPrompt || activityPrompt;

      if (!finalPrompt) {
        setError("Please select an activity or write a prompt!");
        setLoading(false);
        return;
      }

      let result: string;
      if (uploadedImage) {
        result = await editAdventureImage(uploadedImage, finalPrompt, uploadedMimeType);
      } else {
        result = await generateAdventureImage(finalPrompt, aspectRatio);
      }

      setGeneratedImage(result);
      
      if (selectedCountry && selectedActivity) {
        const stampId = `${selectedCountry.id}-${selectedActivity.id}`;
        if (!passport.includes(stampId)) {
          setPassport(prev => [...prev, stampId]);
        }
      }

    } catch (err: any) {
      setError(err.message || "Failed to create adventure. Try again!");
    } finally {
      setLoading(false);
    }
  };

  const filteredCountries = COUNTRIES.filter(country => {
    if (selectedMood === 'All') return true;
    return country.activities.some(act => act.mood === selectedMood);
  });

  const getActivitiesForCountry = (country: Country) => {
    if (selectedMood === 'All') return country.activities;
    return country.activities.filter(act => act.mood === selectedMood);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleGenerate();
    }
  };

  return (
    <div className="max-w-7xl mx-auto p-0 md:p-4 font-sans">
      
      {/* Top Stats / Love Diary Header */}
      <div className="flex flex-col sm:flex-row justify-between items-center mb-6 bg-white/70 backdrop-blur-md p-4 rounded-full shadow-md border border-rose-gold gap-3">
        <div className="flex items-center gap-2">
          <BookOpen className="text-rose-dark" />
          <span className="font-bold text-gray-700 font-playfair text-xl">Love Diary:</span>
          <span className="bg-gradient-to-r from-rose-gold to-rose-dark text-white px-4 py-1 rounded-full text-sm font-bold shadow-sm font-playfair">
            {passport.length} Memories
          </span>
        </div>
        <button 
          onClick={handleRandomize}
          className="w-full sm:w-auto flex justify-center items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-lulu-yellow to-orange-300 text-white rounded-full font-bold shadow-md hover:shadow-lg hover:scale-105 active:scale-95 transition-all"
        >
          <Stars size={18} /> <span className="font-playfair">Surprise Us!</span>
        </button>
      </div>

      {/* Main Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-24 md:mb-12">
        
        {/* LEFT COLUMN: Upload & Config */}
        <div className="lg:col-span-4 space-y-6">
          {/* Upload Card */}
          <div className="bg-warm-cream/80 backdrop-blur-md rounded-3xl shadow-xl p-5 md:p-6 border border-rose-gold/30 relative overflow-hidden group">
            
            <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2 relative z-10 font-playfair">
              <Camera className="text-rose-dark" /> Upload Photo
            </h2>
            
            <div 
              className={`relative border-dashed border-4 rounded-[2rem] p-4 md:p-8 text-center cursor-pointer transition-colors overflow-hidden min-h-[240px] flex flex-col justify-center items-center z-10 ${uploadedImage ? 'border-rose-gold bg-white' : 'border-rose-200 hover:border-rose-gold hover:bg-white'}`}
              onClick={() => {
                playClickSound();
                fileInputRef.current?.click();
              }}
            >
              {uploadedImage ? (
                <>
                  {/* Photo Preview with subtle styling */}
                  <div className="relative rounded-2xl overflow-hidden shadow-md border-4 border-white">
                    <img src={uploadedImage} alt="Uploaded" className="w-full max-h-56 object-contain" />
                  </div>
                  <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity text-white font-bold backdrop-blur-sm rounded-[2rem]">
                    <Heart className="mr-2 fill-current" /> Change Photo
                  </div>
                </>
              ) : (
                <div className="flex flex-col items-center text-rose-400">
                  <div className="bg-white p-5 rounded-full shadow-sm mb-3 border border-rose-100">
                    <ImageIcon size={32} className="text-rose-gold" />
                  </div>
                  <p className="font-playfair font-bold text-xl text-gray-600">Tap to Upload</p>
                  <p className="text-xs text-rose-400 mt-2 font-playfair italic">"Capture the moment..."</p>
                </div>
              )}
              <input type="file" ref={fileInputRef} onChange={handleFileUpload} accept="image/*" className="hidden" />
            </div>

            {/* Aspect Ratio */}
            {!uploadedImage && (
              <div className="mt-6 relative z-10">
                <h3 className="font-bold text-gray-600 mb-3 text-sm font-playfair tracking-wide">FRAME SHAPE</h3>
                <div className="flex flex-wrap gap-2">
                  {Object.values(AspectRatio).map((ratio) => (
                    <button
                      key={ratio}
                      onClick={() => setAspectRatio(ratio)}
                      className={`px-4 py-2 rounded-full text-xs font-bold font-playfair transition-all ${
                        aspectRatio === ratio 
                          ? 'bg-rose-gold text-white shadow-md scale-105' 
                          : 'bg-white text-gray-500 border border-rose-100'
                      }`}
                    >
                      {ratio}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Custom Prompt Card */}
          <div className="bg-warm-cream/80 backdrop-blur-md rounded-3xl shadow-xl p-5 md:p-6 border border-rose-gold/30">
            <div className="flex justify-between items-center mb-3">
              <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2 font-playfair">
                <Wand2 className="text-lulu-yellow" /> Custom Dream
              </h2>
              <button
                onClick={handleAutoPrompt}
                disabled={isGeneratingPrompt}
                className="text-xs bg-white text-rose-dark border border-rose-200 px-3 py-1.5 rounded-full flex items-center gap-1 shadow-sm font-bold font-playfair hover:bg-rose-50"
              >
                {isGeneratingPrompt ? <Sparkles size={12} className="animate-spin"/> : <Stars size={12}/>}
                Magic Prompt
              </button>
            </div>
            <div className="bg-white p-1 rounded-xl border border-rose-100 shadow-inner">
              <textarea
                value={customPrompt}
                onChange={(e) => {
                  setCustomPrompt(e.target.value);
                  setSelectedActivity(null);
                }}
                onKeyDown={handleKeyDown}
                placeholder="Or enter your own dream adventure here..."
                className="w-full p-4 rounded-lg outline-none resize-none h-32 text-sm bg-white text-gray-800 placeholder-gray-400 font-playfair"
              />
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Destination & Activity Selector */}
        <div className="lg:col-span-8 min-h-[500px]">
          <div className="bg-warm-cream/90 backdrop-blur-md rounded-3xl shadow-xl p-4 md:p-6 border border-rose-gold/30 h-full flex flex-col relative">
            
            {/* Mood Filter - Scrollable */}
            <div className="relative mb-6 px-8 md:px-10">
              <button 
                onClick={() => scrollMoods('left')}
                className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white p-2 rounded-full shadow-md text-rose-gold hover:text-rose-dark transition-all border border-rose-100"
              >
                <ChevronLeft size={20} />
              </button>

              <div 
                ref={moodScrollRef}
                className="flex gap-3 overflow-x-auto pb-4 pt-2 custom-scrollbar scroll-smooth px-2 snap-x"
              >
                {MOODS.map((mood) => (
                  <button
                    key={mood.label}
                    onClick={() => {
                        playClickSound();
                        setSelectedMood(mood.value);
                    }}
                    className={`snap-center flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-bold whitespace-nowrap transition-all shadow-sm font-playfair ${
                      selectedMood === mood.value
                        ? 'bg-gradient-to-r from-rose-gold to-rose-dark text-white scale-105 shadow-rose-200'
                        : 'bg-white text-gray-600 hover:bg-rose-50 border border-rose-100'
                    }`}
                  >
                    {mood.icon} {mood.label}
                  </button>
                ))}
              </div>

              <button 
                onClick={() => scrollMoods('right')}
                className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white p-2 rounded-full shadow-md text-rose-gold hover:text-rose-dark transition-all border border-rose-100"
              >
                <ChevronRight size={20} />
              </button>
            </div>

            {/* Navigation */}
            {selectedCountry && (
              <button 
                onClick={() => setSelectedCountry(null)}
                className="self-start mb-4 flex items-center gap-2 text-sm font-bold text-rose-dark hover:text-rose-gold transition-colors pl-2 font-playfair"
              >
                <ArrowLeft size={18} /> Back to Map
              </button>
            )}

            {/* Content Area */}
            <div className="flex-1 overflow-y-auto custom-scrollbar pb-20 md:pb-0">
              
              {!selectedCountry ? (
                /* Mobile: Swipeable Carousel | Desktop: Grid */
                <div className="flex overflow-x-auto snap-x snap-mandatory gap-4 pb-4 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible">
                  {filteredCountries.map((country) => (
                    <div 
                      key={country.id}
                      onClick={() => {
                          playClickSound();
                          setSelectedCountry(country);
                      }}
                      className="min-w-[260px] md:min-w-0 snap-center group relative rounded-2xl overflow-hidden cursor-pointer shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-1 border-[3px] border-white"
                    >
                      <div className="aspect-[4/3] relative">
                        <img src={country.bgImage} alt={country.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                        <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                          <div className="text-4xl mb-2 drop-shadow-md">{country.flag}</div>
                          <h3 className="font-bold text-xl leading-tight font-playfair tracking-wide">{country.name}</h3>
                          <p className="text-xs opacity-90 font-sans mt-1">{getActivitiesForCountry(country).length} Adventures</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                /* Activity List */
                <div className="animate-fade-in-up">
                  <div className="flex items-center gap-3 mb-6 px-2 border-b border-rose-100 pb-4">
                    <span className="text-4xl md:text-5xl drop-shadow-sm">{selectedCountry.flag}</span>
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-800 font-playfair">{selectedCountry.name}</h2>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {getActivitiesForCountry(selectedCountry).map((activity) => {
                      const isCompleted = passport.includes(`${selectedCountry.id}-${activity.id}`);
                      return (
                        <div 
                          key={activity.id}
                          onClick={() => {
                            playClickSound();
                            setSelectedActivity(activity);
                            setCustomPrompt('');
                          }}
                          className={`relative p-4 rounded-2xl border-2 cursor-pointer transition-all active:scale-98 ${
                            selectedActivity?.id === activity.id 
                              ? 'border-rose-gold bg-white ring-2 ring-rose-100 shadow-lg' 
                              : 'border-white hover:border-rose-200 hover:bg-white/60 bg-white/40'
                          }`}
                        >
                          <div className="flex justify-between items-start gap-2">
                            <div>
                              <h4 className="font-bold text-gray-800 text-lg leading-tight font-playfair">{activity.name}</h4>
                              <span className="inline-block mt-2 text-xs px-2 py-1 rounded-full bg-white border border-rose-100 text-rose-400 font-semibold shadow-sm">
                                {activity.mood}
                              </span>
                            </div>
                            {isCompleted ? (
                              <span className="bg-lulu-teal text-white text-xs px-2 py-1 rounded-full font-bold shadow-sm transform rotate-12 border border-white font-playfair">
                                Visited!
                              </span>
                            ) : selectedActivity?.id === activity.id && (
                                <Heart className="text-rose-gold fill-current animate-heartbeat" size={20} />
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

          </div>
        </div>
      </div>

      {/* Sticky Generate Button for Mobile */}
      <div className="fixed bottom-6 left-4 right-4 md:static md:text-center md:mb-12 z-30 pointer-events-none">
        <div className="pointer-events-auto">
            <button
            onClick={handleGenerate}
            disabled={loading}
            className={`
                w-full md:w-auto px-8 py-4 md:px-16 md:py-5 rounded-full text-xl md:text-3xl font-bold text-white shadow-2xl border-4 border-white/80 backdrop-blur-sm font-great-vibes tracking-wide
                transform transition-all duration-200 flex items-center justify-center gap-3
                ${loading ? 'bg-gray-400 cursor-not-allowed' : 'bg-gradient-to-r from-rose-gold to-rose-dark hover:scale-105 active:scale-95 shadow-rose-300/50'}
            `}
            >
            {loading ? (
                <>
                <div className="animate-heartbeat">❤️</div> Creating Magic...
                </>
            ) : (
                <>
                <span>Start Adventure</span> <Plane className="transform -rotate-45 fill-current" />
                </>
            )}
            </button>
        </div>
      </div>

      {/* RESULTS SECTION */}
      {generatedImage && (
        <div className="bg-warm-cream/95 backdrop-blur-xl rounded-[2rem] shadow-2xl p-6 md:p-10 border border-rose-gold animate-fade-in-up mb-24 relative z-40 max-w-5xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold text-center text-rose-dark mb-8 font-great-vibes flex items-center justify-center gap-4">
            <Sparkles className="text-gold-accent" /> Adventure Captured! <Sparkles className="text-gold-accent" />
          </h2>
          
          <div className={`flex flex-col ${uploadedImage ? 'lg:flex-row' : ''} gap-8 items-center justify-center mb-8`}>
            
            {uploadedImage && (
              <div className="w-full max-w-xs md:max-w-sm relative">
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-white px-4 py-1 rounded-full text-xs font-bold text-rose-400 shadow-sm uppercase tracking-widest border border-rose-100 z-10">Original</div>
                {/* Frame Effect */}
                <div className="p-3 bg-white rounded-2xl shadow-lg border border-rose-100 rotate-[-2deg] hover:rotate-0 transition-transform duration-500">
                    <img 
                    src={uploadedImage} 
                    alt="Original" 
                    className="w-full rounded-xl" 
                    />
                </div>
              </div>
            )}

            {uploadedImage && <div className="text-4xl text-rose-gold lg:rotate-0 rotate-90 animate-heartbeat">♥</div>}

            <div className="w-full max-w-xl relative group">
               {/* Romantic Frame Container */}
              <div className="romantic-frame rotate-1 hover:rotate-0 transition-transform duration-700">
                  <img 
                    src={generatedImage} 
                    alt="Generated Adventure" 
                    className="w-full h-auto block"
                  />
              </div>
              <div className="mt-4 text-center">
                  <p className="font-playfair italic text-gray-600 text-lg">
                    {selectedActivity ? `${selectedCountry?.name} - ${selectedActivity.name}` : 'Custom Dream'}
                  </p>
                  <p className="text-xs text-rose-400 uppercase tracking-widest mt-1">{new Date().toLocaleDateString()}</p>
              </div>
            </div>
          </div>
          
          {/* Action Buttons */}
          <div className="flex flex-wrap justify-center gap-4 mt-6">
            <a 
              href={generatedImage} 
              download={`lolo-loly-love-adventure-${Date.now()}.png`}
              className="flex-1 min-w-[140px] max-w-[200px] bg-gradient-to-r from-gray-800 to-gray-900 text-white px-6 py-3 rounded-full font-bold shadow-lg flex items-center justify-center gap-2 hover:-translate-y-1 transition-all font-playfair"
            >
              <Download size={18} /> Save Memory
            </a>
            
            <button 
              onClick={() => window.open(`https://twitter.com/intent/tweet?text=Lolo %26 Loly just had a magical adventure in ${selectedCountry?.name || 'Dreamland'}! 💖&url=${window.location.href}`, '_blank')}
              className="flex-1 min-w-[140px] max-w-[200px] bg-[#1DA1F2] text-white px-6 py-3 rounded-full font-bold shadow-md flex items-center justify-center gap-2 hover:-translate-y-1 transition-all font-playfair"
            >
              <Twitter size={18} /> Tweet
            </button>

            <button 
              onClick={() => {
                const link = document.createElement('a');
                link.href = generatedImage;
                link.download = `LoloLoly-${Date.now()}.jpg`;
                link.click();
                alert("Image downloaded! Open Instagram to share this memory. 📸");
              }}
              className="flex-1 min-w-[140px] max-w-[200px] bg-gradient-to-r from-[#833ab4] via-[#fd1d1d] to-[#fcb045] text-white px-6 py-3 rounded-full font-bold shadow-md flex items-center justify-center gap-2 hover:-translate-y-1 transition-all font-playfair"
            >
              <Instagram size={18} /> Story
            </button>

            <button 
              onClick={() => {
                if (navigator.share) {
                    navigator.share({
                        title: 'Our Romantic Adventure',
                        text: 'Look at this beautiful memory created with Gemini!',
                        url: window.location.href
                    }).catch(() => {});
                }
              }}
              className="flex-1 min-w-[140px] max-w-[200px] bg-white text-rose-dark border-2 border-rose-100 px-6 py-3 rounded-full font-bold shadow-md flex items-center justify-center gap-2 hover:bg-rose-50 hover:-translate-y-1 transition-all font-playfair"
            >
              <Share2 size={18} /> Share Love
            </button>
          </div>

          <div className="mt-10 text-center">
             <button 
               onClick={() => {
                   setGeneratedImage(null);
                   playClickSound();
               }}
               className="text-gray-400 hover:text-rose-gold font-medium transition-colors flex items-center justify-center gap-2 mx-auto text-sm uppercase tracking-widest"
             >
                <Shuffle size={14} /> Create Another Memory
             </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdventureCreator;
