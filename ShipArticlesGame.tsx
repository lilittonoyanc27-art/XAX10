import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Anchor, 
  Navigation, 
  Ship, 
  Trophy, 
  RefreshCw, 
  Play, 
  CheckCircle2, 
  XCircle,
  Waves,
  Compass,
  Wind,
  User,
  Sword,
  Star
} from 'lucide-react';

interface Item {
  word: string;
  translation: string;
  article: 'un' | 'una' | 'unos' | 'unas';
}

const ITEMS: Item[] = [
  { word: 'barco', translation: 'նավ', article: 'un' },
  { word: 'ancla', translation: 'խարիսխ', article: 'un' }, // Note: 'el ancla' but 'un ancla' is correct for singular feminine starting with stressed 'a', but usually taught as 'un' for simplicity or 'el'. Actually 'un' is used.
  { word: 'vela', translation: 'առագաստ', article: 'una' },
  { word: 'isla', translation: 'կղզի', article: 'una' },
  { word: 'pirata', translation: 'ծովահեն', article: 'un' },
  { word: 'tesoro', translation: 'գանձ', article: 'un' },
  { word: 'mapa', translation: 'քարտեզ', article: 'un' },
  { word: 'brújula', translation: 'կողմնացույց', article: 'una' },
  { word: 'olas', translation: 'ալիքներ', article: 'unas' },
  { word: 'peces', translation: 'ձկներ', article: 'unos' },
  { word: 'tiburón', translation: 'շնաձուկ', article: 'un' },
  { word: 'red', translation: 'ցանց', article: 'una' },
  { word: 'monedas', translation: 'մետաղադրամներ', article: 'unas' },
  { word: 'cofre', translation: 'սնդուկ', article: 'un' },
  { word: 'botella', translation: 'շիշ', article: 'una' },
  { word: 'estrellas', translation: 'աստղեր', article: 'unas' },
  { word: 'puerto', translation: 'նավահանգիստ', article: 'un' },
  { word: 'tormentա', translation: 'փոթորիկ', article: 'una' },
  { word: 'cañón', translation: 'թնդանոթ', article: 'un' },
  { word: 'cañones', translation: 'թնդանոթներ', article: 'unos' },
];

export default function ShipArticlesGame() {
  const [gameState, setGameState] = useState<'start' | 'playing' | 'finished'>('start');
  const [currentPlayer, setCurrentPlayer] = useState<1 | 2>(1);
  const [scores, setScores] = useState({ 1: 0, 2: 0 });
  const [currentIndex, setCurrentIndex] = useState(0);
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);
  const [showPirate, setShowPirate] = useState(false);
  const [shuffledItems, setShuffledItems] = useState<Item[]>([]);

  useEffect(() => {
    if (gameState === 'start') {
      setShuffledItems([...ITEMS].sort(() => Math.random() - 0.5));
    }
  }, [gameState]);

  const currentItem = shuffledItems[currentIndex];

  const handleChoice = (choice: string) => {
    if (feedback || gameState !== 'playing' || showPirate) return;

    if (choice === currentItem.article) {
      setFeedback('correct');
      setScores(prev => ({ ...prev, [currentPlayer]: prev[currentPlayer] + 1 }));
      
      setTimeout(() => {
        setFeedback(null);
        // Switch player after a correct answer
        setCurrentPlayer(currentPlayer === 1 ? 2 : 1);
        if (currentIndex < shuffledItems.length - 1) {
          setCurrentIndex(prev => prev + 1);
        } else {
          setGameState('finished');
        }
      }, 1000);
    } else {
      setFeedback('wrong');
      setShowPirate(true);
      setTimeout(() => {
        setFeedback(null);
        setShowPirate(false);
        // Switch player even after a wrong answer
        setCurrentPlayer(currentPlayer === 1 ? 2 : 1);
        if (currentIndex < shuffledItems.length - 1) {
          setCurrentIndex(prev => prev + 1);
        } else {
          setGameState('finished');
        }
      }, 1500);
    }
  };

  const restart = () => {
    setGameState('start');
    setCurrentIndex(0);
    setScores({ 1: 0, 2: 0 });
    setCurrentPlayer(1);
    setFeedback(null);
  };

  return (
    <div className="min-h-screen bg-[#0c4a6e] text-white font-sans selection:bg-sky-500/30 overflow-hidden flex flex-col relative">
      {/* Animated Waves Background */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
        <div className="absolute bottom-0 left-0 right-0 h-64 bg-sky-400/20 animate-pulse" style={{ borderRadius: '100% 100% 0 0' }} />
        <Waves className="absolute top-20 left-10 w-20 h-20 text-sky-300 animate-bounce" />
        <Wind className="absolute top-40 right-20 w-16 h-16 text-sky-200 animate-pulse" />
      </div>

      {/* Header */}
      <header className="bg-slate-900/80 backdrop-blur-md border-b-4 border-sky-900 p-6 sticky top-0 z-50 shadow-2xl">
        <div className="max-w-5xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-4">
            <div className="bg-sky-600 p-3 rounded-2xl shadow-lg shadow-sky-900/50">
              <Ship className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-black tracking-tighter uppercase italic">Batalla Naval de Artículos</h1>
              <p className="text-[10px] font-bold text-sky-400 uppercase tracking-[0.3em]">Ծովային մարտ հոդերի համար</p>
            </div>
          </div>

          <div className="flex gap-8">
            <div className={`flex flex-col items-center transition-all duration-500 ${currentPlayer === 1 ? 'scale-110' : 'opacity-50'}`}>
              <div className={`p-2 rounded-xl mb-1 ${currentPlayer === 1 ? 'bg-sky-500 shadow-[0_0_15px_rgba(14,165,233,0.5)]' : 'bg-slate-800'}`}>
                <User className="w-5 h-5" />
              </div>
              <p className="text-[10px] font-black uppercase tracking-widest text-sky-300">Խաղացող 1</p>
              <div className="flex items-center gap-2">
                <Anchor className="w-4 h-4 text-yellow-400" />
                <span className="text-2xl font-black tabular-nums">{scores[1]}</span>
              </div>
            </div>

            <div className="w-[2px] bg-sky-900/50 self-stretch" />

            <div className={`flex flex-col items-center transition-all duration-500 ${currentPlayer === 2 ? 'scale-110' : 'opacity-50'}`}>
              <div className={`p-2 rounded-xl mb-1 ${currentPlayer === 2 ? 'bg-rose-500 shadow-[0_0_15px_rgba(244,63,94,0.5)]' : 'bg-slate-800'}`}>
                <User className="w-5 h-5" />
              </div>
              <p className="text-[10px] font-black uppercase tracking-widest text-rose-300">Խաղացող 2</p>
              <div className="flex items-center gap-2">
                <Anchor className="w-4 h-4 text-yellow-400" />
                <span className="text-2xl font-black tabular-nums">{scores[2]}</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-5xl mx-auto w-full px-6 py-12 flex flex-col items-center justify-center gap-12 relative z-10">
        <AnimatePresence mode="wait">
          {gameState === 'start' ? (
            <motion.div 
              key="start"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="text-center space-y-10"
            >
              <div className="relative inline-block">
                <div className="bg-slate-900/50 p-12 rounded-[4rem] border-4 border-sky-800 backdrop-blur-xl shadow-2xl">
                  <Compass className="w-32 h-32 text-sky-400 mx-auto animate-[spin_10s_linear_infinite]" />
                </div>
                <motion.div 
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ repeat: Infinity, duration: 4 }}
                  className="absolute -bottom-6 -right-6 bg-yellow-500 p-6 rounded-full shadow-2xl border-4 border-white"
                >
                  <Navigation className="w-10 h-10 text-slate-900 fill-current" />
                </motion.div>
              </div>
              
              <div className="space-y-4">
                <h2 className="text-6xl font-black tracking-tighter uppercase italic leading-none">
                  Նավապետների <br /> <span className="text-sky-400">Մրցույթ</span>
                </h2>
                <p className="text-sky-200/70 max-w-md mx-auto font-medium text-lg">
                  Հավաքեք խարիսխներ՝ ճիշտ ընտրելով հոդերը: Եթե սխալվեք, հերթը կանցնի մյուս նավապետին:
                </p>
              </div>

              <button 
                onClick={() => setGameState('playing')}
                className="group relative px-20 py-8 bg-sky-500 text-white rounded-[3rem] font-black uppercase tracking-[0.2em] hover:bg-sky-400 transition-all shadow-[0_20px_50px_rgba(14,165,233,0.3)] flex items-center gap-6 overflow-hidden mx-auto"
              >
                <Play className="w-8 h-8 fill-current" />
                Բարձրացնել Առագաստները
                <motion.div 
                  className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"
                />
              </button>
            </motion.div>
          ) : gameState === 'playing' ? (
            <motion.div 
              key="playing"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="w-full space-y-12"
            >
              {/* Turn Indicator */}
              <div className="flex justify-center">
                <div className={`px-8 py-3 rounded-2xl border-2 flex items-center gap-4 transition-all duration-500 ${currentPlayer === 1 ? 'bg-sky-500/20 border-sky-500 text-sky-400' : 'bg-rose-500/20 border-rose-500 text-rose-400'}`}>
                  <Sword className={`w-5 h-5 ${currentPlayer === 1 ? 'rotate-45' : '-rotate-45'}`} />
                  <span className="font-black uppercase tracking-widest text-sm">
                    Հերթը Խաղացող {currentPlayer}-ինն է
                  </span>
                </div>
              </div>

              {/* Word Card */}
              <div className="relative flex justify-center">
                {/* Funny Pirate Animation */}
                <AnimatePresence>
                  {showPirate && (
                    <motion.div
                      initial={{ x: '-100vw', y: 0, rotate: 0, scale: 0.5 }}
                      animate={{ 
                        x: '100vw', 
                        y: [0, -100, 0, -100, 0],
                        rotate: [0, 20, -20, 20, 0],
                        scale: [0.5, 1.2, 1.2, 1.2, 0.5]
                      }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 1.5, ease: "easeInOut" }}
                      className="absolute top-0 left-0 z-50 flex flex-col items-center"
                    >
                      <div className="bg-white text-slate-900 px-6 py-3 rounded-[2rem] font-black text-sm mb-4 shadow-2xl relative after:content-[''] after:absolute after:top-full after:left-1/2 after:-translate-x-1/2 after:border-[12px] after:border-transparent after:border-t-white">
                        ¡Arrr! ¡Casi lo logras!
                      </div>
                      <img 
                        src="https://picsum.photos/seed/pirate/200/200" 
                        alt="Funny Pirate" 
                        className="w-40 h-40 rounded-full border-8 border-white shadow-2xl object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </motion.div>
                  )}
                </AnimatePresence>

                <AnimatePresence mode="wait">
                  <motion.div 
                    key={currentItem.word}
                    initial={{ opacity: 0, x: 100, rotate: 5 }}
                    animate={{ opacity: 1, x: 0, rotate: 0 }}
                    exit={{ opacity: 0, x: -100, rotate: -5 }}
                    className={`
                      bg-slate-900/80 backdrop-blur-2xl p-16 rounded-[4rem] border-4 flex flex-col items-center gap-8 min-w-[350px] shadow-2xl relative
                      ${feedback === 'correct' ? 'border-emerald-500 shadow-emerald-500/20' : feedback === 'wrong' ? 'border-rose-500 shadow-rose-500/20 animate-shake' : 'border-sky-800'}
                    `}
                  >
                    <div className="p-8 rounded-full bg-sky-500/10 border-2 border-sky-500/20">
                      <Anchor className={`w-16 h-16 ${feedback === 'correct' ? 'text-emerald-500' : feedback === 'wrong' ? 'text-rose-500' : 'text-sky-400'}`} />
                    </div>
                    <div className="text-center space-y-2">
                      <h3 className="text-6xl font-black tracking-tight italic">{currentItem.word}</h3>
                      <p className="text-xl font-bold text-sky-400/50 uppercase tracking-widest">({currentItem.translation})</p>
                    </div>

                    {/* Feedback Overlay */}
                    <AnimatePresence>
                      {feedback === 'correct' && (
                        <motion.div initial={{ scale: 0, rotate: -20 }} animate={{ scale: 1, rotate: 0 }} className="absolute -top-8 -right-8 bg-emerald-500 p-6 rounded-full shadow-2xl border-4 border-white">
                          <CheckCircle2 className="w-10 h-10 text-white" />
                        </motion.div>
                      )}
                      {feedback === 'wrong' && (
                        <motion.div initial={{ scale: 0, rotate: 20 }} animate={{ scale: 1, rotate: 0 }} className="absolute -top-8 -right-8 bg-rose-500 p-6 rounded-full shadow-2xl border-4 border-white">
                          <XCircle className="w-10 h-10 text-white" />
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Choices */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
                {['un', 'una', 'unos', 'unas'].map((choice) => (
                  <motion.button
                    key={choice}
                    whileHover={{ scale: 1.05, y: -8 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleChoice(choice)}
                    className={`
                      py-8 rounded-[2rem] font-black text-3xl uppercase tracking-widest transition-all shadow-2xl border-b-8
                      ${choice === 'un' || choice === 'unos' ? 'bg-sky-600 border-sky-800 text-white hover:bg-sky-500' : 'bg-sky-800 border-sky-950 text-sky-200 hover:bg-sky-700'}
                    `}
                  >
                    {choice}
                  </motion.button>
                ))}
              </div>
            </motion.div>
          ) : (
            <motion.div 
              key="finished"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center space-y-12"
            >
              <div className="relative inline-block">
                <Trophy className="w-40 h-40 text-yellow-400 mx-auto drop-shadow-[0_0_50px_rgba(250,204,21,0.5)]" />
                <motion.div 
                  animate={{ y: [0, -20, 0] }}
                  transition={{ repeat: Infinity, duration: 2 }}
                  className="absolute -top-6 -right-6 bg-sky-500 p-6 rounded-full shadow-2xl border-4 border-white"
                >
                  <Star className="w-10 h-10 text-white fill-current" />
                </motion.div>
              </div>

              <div className="space-y-4">
                <h2 className="text-6xl font-black tracking-tighter uppercase italic">
                  {scores[1] === scores[2] ? 'Ոչ-ոքի' : `Հաղթեց Խաղացող ${scores[1] > scores[2] ? '1' : '2'}-ը`}
                </h2>
                <p className="text-2xl font-medium text-sky-300/70">Մարտը ավարտվեց: Դուք իսկական նավապետներ եք:</p>
              </div>

              <div className="flex gap-8 justify-center">
                <div className="bg-slate-900/50 p-10 rounded-[3rem] border-4 border-sky-500 shadow-2xl min-w-[200px]">
                  <p className="text-xs font-black text-sky-400 uppercase tracking-widest mb-2">Խաղացող 1</p>
                  <p className="text-6xl font-black text-white">{scores[1]}</p>
                </div>
                <div className="bg-slate-900/50 p-10 rounded-[3rem] border-4 border-rose-500 shadow-2xl min-w-[200px]">
                  <p className="text-xs font-black text-rose-400 uppercase tracking-widest mb-2">Խաղացող 2</p>
                  <p className="text-6xl font-black text-white">{scores[2]}</p>
                </div>
              </div>

              <button 
                onClick={restart}
                className="px-16 py-6 bg-white text-slate-900 rounded-[2.5rem] font-black uppercase tracking-widest hover:bg-sky-400 hover:text-white transition-all shadow-2xl flex items-center gap-4 mx-auto"
              >
                <RefreshCw className="w-6 h-6" />
                Նոր Մարտ
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer Mascot */}
      <footer className="bg-slate-950/50 backdrop-blur-md border-t-4 border-sky-900 p-8">
        <div className="max-w-5xl mx-auto flex items-center justify-center gap-10">
          <div className="bg-sky-600 p-6 rounded-[2rem] shadow-2xl shadow-sky-900/50 relative">
            <Ship className="w-10 h-10 text-white" />
            <motion.div 
              animate={{ rotate: [0, 360] }}
              transition={{ repeat: Infinity, duration: 10, ease: "linear" }}
              className="absolute -top-2 -right-2 bg-yellow-500 p-2 rounded-full"
            >
              <Compass className="w-4 h-4 text-slate-900" />
            </motion.div>
          </div>
          <div className="max-w-md">
            <p className="text-xs font-black uppercase tracking-[0.3em] text-sky-400 mb-2">Նավապետի Խորհուրդը</p>
            <p className="text-sm text-sky-200/60 leading-relaxed font-medium">
              Հիշիր, նավապետ. եթե բառը վերջանում է **-o**-ով, այն սովորաբար արական է (**un/unos**), իսկ եթե **-a**-ով՝ իգական (**una/unas**): Բայց զգույշ եղիր բացառություններից:
            </p>
          </div>
        </div>
      </footer>

      <style dangerouslySetInnerHTML={{ __html: `
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;700;900&display=swap');
        body { font-family: 'Inter', sans-serif; }
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-15px); }
          75% { transform: translateX(15px); }
        }
        .animate-shake { animation: shake 0.2s ease-in-out 0s 2; }
      `}} />
    </div>
  );
}
