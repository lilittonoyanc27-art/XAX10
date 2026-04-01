import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Star, 
  Trophy, 
  RefreshCw, 
  Play, 
  CheckCircle2, 
  XCircle,
  Bird,
  Package,
  Boxes,
  Sparkles,
  Heart
} from 'lucide-react';

interface Item {
  word: string;
  translation: string;
  article: 'un' | 'una' | 'unos' | 'unas';
  icon: React.ReactNode;
}

const ITEMS: Item[] = [
  { word: 'libro', translation: 'գիրք', article: 'un', icon: <Package className="w-8 h-8" /> },
  { word: 'mesa', translation: 'սեղան', article: 'una', icon: <Boxes className="w-8 h-8" /> },
  { word: 'libros', translation: 'գրքեր', article: 'unos', icon: <Package className="w-8 h-8" /> },
  { word: 'mesas', translation: 'սեղաններ', article: 'unas', icon: <Boxes className="w-8 h-8" /> },
  { word: 'gato', translation: 'կատու', article: 'un', icon: <Bird className="w-8 h-8" /> },
  { word: 'gata', translation: 'կատու (էգ)', article: 'una', icon: <Bird className="w-8 h-8" /> },
  { word: 'gatos', translation: 'կատուներ', article: 'unos', icon: <Bird className="w-8 h-8" /> },
  { word: 'gatas', translation: 'կատուներ (էգ)', article: 'unas', icon: <Bird className="w-8 h-8" /> },
  { word: 'perro', translation: 'շուն', article: 'un', icon: <Bird className="w-8 h-8" /> },
  { word: 'perros', translation: 'շներ', article: 'unos', icon: <Bird className="w-8 h-8" /> },
  { word: 'flor', translation: 'ծաղիկ', article: 'una', icon: <Sparkles className="w-8 h-8" /> },
  { word: 'flores', translation: 'ծաղիկներ', article: 'unas', icon: <Sparkles className="w-8 h-8" /> },
  { word: 'manzana', translation: 'խնձոր', article: 'una', icon: <Package className="w-8 h-8" /> },
  { word: 'manzanas', translation: 'խնձորներ', article: 'unas', icon: <Package className="w-8 h-8" /> },
  { word: 'niño', translation: 'տղա', article: 'un', icon: <Heart className="w-8 h-8" /> },
  { word: 'niños', translation: 'տղաներ', article: 'unos', icon: <Heart className="w-8 h-8" /> },
  { word: 'niña', translation: 'աղջիկ', article: 'una', icon: <Heart className="w-8 h-8" /> },
  { word: 'niñas', translation: 'աղջիկներ', article: 'unas', icon: <Heart className="w-8 h-8" /> },
  { word: 'coche', translation: 'մեքենա', article: 'un', icon: <Boxes className="w-8 h-8" /> },
  { word: 'coches', translation: 'մեքենաներ', article: 'unos', icon: <Boxes className="w-8 h-8" /> },
];

export default function ArticlesGame() {
  const [gameState, setGameState] = useState<'start' | 'playing' | 'finished'>('start');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);
  const [shuffledItems, setShuffledItems] = useState<Item[]>([]);

  useEffect(() => {
    if (gameState === 'start') {
      setShuffledItems([...ITEMS].sort(() => Math.random() - 0.5));
    }
  }, [gameState]);

  const currentItem = shuffledItems[currentIndex];

  const handleChoice = (choice: string) => {
    if (feedback) return;

    if (choice === currentItem.article) {
      setScore(s => s + 10);
      setFeedback('correct');
      setTimeout(() => {
        setFeedback(null);
        if (currentIndex < shuffledItems.length - 1) {
          setCurrentIndex(prev => prev + 1);
        } else {
          setGameState('finished');
        }
      }, 800);
    } else {
      setFeedback('wrong');
      setTimeout(() => setFeedback(null), 800);
    }
  };

  const restart = () => {
    setGameState('start');
    setCurrentIndex(0);
    setScore(0);
    setFeedback(null);
  };

  return (
    <div className="min-h-screen bg-[#f0f9ff] text-slate-900 font-sans selection:bg-blue-200 overflow-hidden flex flex-col">
      {/* Header */}
      <header className="bg-white border-b-4 border-blue-100 p-6 sticky top-0 z-50 shadow-sm">
        <div className="max-w-4xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="bg-blue-500 p-2 rounded-2xl shadow-lg shadow-blue-200">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-2xl font-black tracking-tight uppercase text-blue-600">Artículos Mágicos</h1>
          </div>
          <div className="flex items-center gap-6">
            <div className="text-right">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Միավորներ</p>
              <p className="text-3xl font-black text-blue-500 tabular-nums">{score}</p>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-4xl mx-auto w-full px-6 py-12 flex flex-col items-center justify-center gap-12">
        <AnimatePresence mode="wait">
          {gameState === 'start' ? (
            <motion.div 
              key="start"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="text-center space-y-8"
            >
              <div className="relative inline-block">
                <div className="bg-white p-10 rounded-[3rem] shadow-2xl border-4 border-blue-100">
                  <Bird className="w-24 h-24 text-blue-500 mx-auto" />
                </div>
                <motion.div 
                  animate={{ y: [0, -10, 0] }}
                  transition={{ repeat: Infinity, duration: 2 }}
                  className="absolute -top-4 -right-4 bg-yellow-400 p-4 rounded-full shadow-lg border-4 border-white"
                >
                  <Star className="w-6 h-6 text-white fill-current" />
                </motion.div>
              </div>
              <div className="space-y-4">
                <h2 className="text-5xl font-black tracking-tight text-slate-800 uppercase leading-tight">
                  Ուրախ <br /> <span className="text-blue-500">Հոդեր</span>
                </h2>
                <p className="text-slate-500 max-w-md mx-auto font-medium text-lg">
                  Օգնիր Խոսեին ընտրել ճիշտ հոդը (un, una, unos, unas) յուրաքանչյուր բառի համար:
                </p>
              </div>
              <button 
                onClick={() => setGameState('playing')}
                className="group relative px-16 py-6 bg-blue-600 text-white rounded-[2.5rem] font-black uppercase tracking-widest hover:bg-blue-700 transition-all shadow-2xl shadow-blue-200 flex items-center gap-4 overflow-hidden mx-auto"
              >
                <Play className="w-6 h-6 fill-current" />
                Սկսել Խաղը
                <motion.div 
                  className="absolute inset-0 bg-white/10 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-500"
                />
              </button>
            </motion.div>
          ) : gameState === 'playing' ? (
            <motion.div 
              key="playing"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="w-full space-y-12"
            >
              {/* Progress */}
              <div className="max-w-md mx-auto w-full space-y-3">
                <div className="flex justify-between text-[10px] font-black text-slate-400 uppercase tracking-widest">
                  <span>Առաջընթաց</span>
                  <span>{currentIndex + 1} / {shuffledItems.length}</span>
                </div>
                <div className="h-3 bg-white rounded-full overflow-hidden border-2 border-blue-50 shadow-inner">
                  <motion.div 
                    className="h-full bg-blue-500"
                    initial={{ width: 0 }}
                    animate={{ width: `${((currentIndex + 1) / shuffledItems.length) * 100}%` }}
                  />
                </div>
              </div>

              {/* Item Card */}
              <div className="relative flex justify-center">
                <AnimatePresence mode="wait">
                  <motion.div 
                    key={currentItem.word}
                    initial={{ opacity: 0, x: 50, rotate: 10 }}
                    animate={{ opacity: 1, x: 0, rotate: 0 }}
                    exit={{ opacity: 0, x: -50, rotate: -10 }}
                    className={`
                      bg-white p-12 rounded-[3.5rem] shadow-2xl border-4 flex flex-col items-center gap-6 min-w-[300px] relative
                      ${feedback === 'correct' ? 'border-emerald-400' : feedback === 'wrong' ? 'border-rose-400 animate-shake' : 'border-blue-100'}
                    `}
                  >
                    <div className={`p-6 rounded-3xl ${feedback === 'correct' ? 'bg-emerald-50' : feedback === 'wrong' ? 'bg-rose-50' : 'bg-blue-50'}`}>
                      {currentItem.icon}
                    </div>
                    <div className="text-center">
                      <h3 className="text-5xl font-black tracking-tight text-slate-800 mb-2">{currentItem.word}</h3>
                      <p className="text-lg font-bold text-slate-400 uppercase tracking-widest">({currentItem.translation})</p>
                    </div>

                    {/* Feedback Icons */}
                    <AnimatePresence>
                      {feedback === 'correct' && (
                        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="absolute -top-6 -right-6 bg-emerald-500 p-4 rounded-full shadow-lg border-4 border-white">
                          <CheckCircle2 className="w-8 h-8 text-white" />
                        </motion.div>
                      )}
                      {feedback === 'wrong' && (
                        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="absolute -top-6 -right-6 bg-rose-500 p-4 rounded-full shadow-lg border-4 border-white">
                          <XCircle className="w-8 h-8 text-white" />
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Choices */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto">
                {['un', 'una', 'unos', 'unas'].map((choice) => (
                  <motion.button
                    key={choice}
                    whileHover={{ scale: 1.05, y: -5 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleChoice(choice)}
                    className={`
                      py-6 rounded-3xl font-black text-2xl uppercase tracking-widest transition-all shadow-lg border-b-8
                      ${choice === 'un' || choice === 'unos' ? 'bg-blue-500 border-blue-700 text-white hover:bg-blue-600' : 'bg-pink-500 border-pink-700 text-white hover:bg-pink-600'}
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
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center space-y-10"
            >
              <div className="relative inline-block">
                <Trophy className="w-32 h-32 text-yellow-400 mx-auto drop-shadow-[0_0_30px_rgba(250,204,21,0.4)]" />
                <motion.div 
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 8, ease: "linear" }}
                  className="absolute -top-4 -right-4 bg-emerald-500 p-4 rounded-full shadow-xl border-4 border-white"
                >
                  <Star className="w-8 h-8 text-white fill-current" />
                </motion.div>
              </div>
              <div className="space-y-4">
                <h2 className="text-5xl font-black tracking-tight text-slate-800 uppercase">Հիանալի է:</h2>
                <p className="text-xl font-medium text-slate-500">Դուք հիանալի տիրապետում եք իսպաներեն հոդերին:</p>
              </div>
              <div className="bg-white p-10 rounded-[3rem] shadow-2xl border-4 border-blue-100 inline-block min-w-[280px]">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Վերջնական Արդյունք</p>
                <p className="text-7xl font-black text-blue-600 tabular-nums">{score}</p>
              </div>
              <div>
                <button 
                  onClick={restart}
                  className="px-16 py-6 bg-blue-600 text-white rounded-[2.5rem] font-black uppercase tracking-widest hover:bg-blue-700 transition-all shadow-2xl shadow-blue-200 flex items-center gap-4 mx-auto"
                >
                  <RefreshCw className="w-6 h-6" />
                  Խաղալ Նորից
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer Mascot Tip */}
      <footer className="bg-white/50 border-t-4 border-blue-100 p-8">
        <div className="max-w-4xl mx-auto flex items-center justify-center gap-8">
          <div className="bg-blue-500 p-5 rounded-3xl shadow-xl shadow-blue-100">
            <Bird className="w-10 h-10 text-white" />
          </div>
          <div className="max-w-md">
            <p className="text-xs font-black uppercase tracking-[0.2em] text-blue-600 mb-2">Jose-ի խորհուրդը</p>
            <p className="text-sm text-slate-500 leading-relaxed font-medium">
              Հիշիր. եթե բառը վերջանում է **-o**-ով, այն սովորաբար արական է (**un/unos**), իսկ եթե **-a**-ով՝ իգական (**una/unas**):
            </p>
          </div>
        </div>
      </footer>

      <style dangerouslySetInnerHTML={{ __html: `
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;700;900&display=swap');
        body { font-family: 'Inter', sans-serif; }
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-10px); }
          75% { transform: translateX(10px); }
        }
        .animate-shake { animation: shake 0.2s ease-in-out 0s 2; }
      `}} />
    </div>
  );
}
