import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { 
  BookOpen, 
  Users, 
  Brain, 
  Trophy, 
  ChevronRight, 
  Star, 
  Info,
  ShoppingBag,
  Menu,
  GraduationCap,
  X
} from 'lucide-react';
import { CHARACTERS, VOCABULARY, QUIZ_QUESTIONS, CHAPTER_NOTES, REWARDS } from './constants';
import { Section, QuizQuestion, Character } from './types';

export default function App() {
  const [activeSection, setActiveSection] = useState<Section>('dashboard');
  const [points, setPoints] = useState(0);
  const [level, setLevel] = useState(1);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [quizIndex, setQuizIndex] = useState(0);
  const [showFeedback, setShowFeedback] = useState<'correct' | 'incorrect' | null>(null);
  const [selectedOptions, setSelectedOptions] = useState<number[]>([]);
  const [unlockedRewards, setUnlockedRewards] = useState<string[]>([]);
  const [selectedCharacter, setSelectedCharacter] = useState<Character | null>(null);

  // Level logic: every 100 points = 1 level
  useEffect(() => {
    const newLevel = Math.floor(points / 100) + 1;
    if (newLevel > level) {
      setLevel(newLevel);
    }
  }, [points]);

  const addPoints = (amount: number) => {
    setPoints(prev => prev + amount);
  };

  const buyItem = (rewardId: string, cost: number) => {
    if (points >= cost && !unlockedRewards.includes(rewardId)) {
      setPoints(prev => prev - cost);
      setUnlockedRewards(prev => [...prev, rewardId]);
      confetti({
        particleCount: 150,
        spread: 100,
        origin: { y: 0.8 },
        colors: ['#fbbf24', '#f59e0b']
      });
    }
  };

  const handleQuizAnswer = () => {
    const question = QUIZ_QUESTIONS[quizIndex] as QuizQuestion;
    let isCorrect = false;

    if (question.isMultiple && Array.isArray(question.answer)) {
      isCorrect = selectedOptions.length === question.answer.length && 
                  selectedOptions.every(opt => (question.answer as number[]).includes(opt));
    } else if (typeof question.answer === 'number') {
      isCorrect = selectedOptions[0] === question.answer;
    }

    if (isCorrect) {
      setShowFeedback('correct');
      addPoints(50);
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#6366f1', '#a855f7', '#ec4899', '#fbbf24']
      });
    } else {
      setShowFeedback('incorrect');
    }
  };

  const nextQuestion = () => {
    setShowFeedback(null);
    setSelectedOptions([]);
    if (quizIndex < QUIZ_QUESTIONS.length - 1) {
      setQuizIndex(quizIndex + 1);
    } else {
      setQuizIndex(0);
      setActiveSection('dashboard');
    }
  };

  const NavItem = ({ section, label, icon: Icon }: { section: Section, label: string, icon: any }) => (
    <button
      onClick={() => {
        setActiveSection(section);
        setIsMenuOpen(false);
      }}
      className={`w-full flex items-center gap-4 p-4 rounded-2xl transition-all ${
        activeSection === section 
          ? 'bg-white/20 shadow-lg border border-white/30' 
          : 'hover:bg-white/10'
      }`}
    >
      <Icon className="w-5 h-5" />
      <span className="font-bold tracking-wide">{label}</span>
      {activeSection === section && (
        <motion.div layoutId="activeNav" className="ml-auto w-2 h-2 bg-yellow-400 rounded-full" />
      )}
    </button>
  );

  return (
    <div className="min-h-screen bg-gradient-to-tr from-[#6366f1] via-[#a855f7] to-[#ec4899] flex items-center justify-center p-4 md:p-8 font-sans text-white overflow-hidden selection:bg-purple-500/30">
      
      {/* Main Glass Container */}
      <div className="w-full max-w-7xl h-[90vh] bg-white/10 backdrop-blur-2xl border border-white/30 rounded-[32px] md:rounded-[40px] shadow-2xl flex flex-col md:flex-row overflow-hidden relative">
        
        {/* Mobile Header */}
        <div className="md:hidden flex items-center justify-between p-4 border-b border-white/10 bg-white/5">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-yellow-400 flex items-center justify-center text-xl shadow-lg shadow-yellow-500/30">👧</div>
            <div>
              <p className="text-xs font-bold leading-none">小豆豆</p>
              <p className="text-xs text-white/60">Lv.{level}</p>
            </div>
          </div>
          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-2 bg-white/10 rounded-lg">
            <Menu className="w-6 h-6" />
          </button>
        </div>

        {/* Left Sidebar */}
        <aside className={`${isMenuOpen ? 'flex' : 'hidden'} md:flex absolute md:relative inset-0 md:inset-auto z-40 md:z-auto w-full md:w-72 bg-white/10 backdrop-blur-3xl md:backdrop-blur-none border-r border-white/20 p-8 flex-col items-center gap-8 overflow-y-auto`}>
          <div className="w-24 h-24 rounded-full bg-yellow-400 border-4 border-white/50 shadow-xl flex items-center justify-center text-5xl shadow-yellow-500/50 relative group">
            👧
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
              className="absolute -inset-2 border-2 border-dashed border-white/30 rounded-full"
            />
          </div>
          
          <div className="text-center group">
            <h2 className="text-xl font-bold tracking-wide group-hover:text-yellow-300 transition-colors">小小探险家</h2>
            <p className="text-sm text-white/70">等级 {level}: {level >= 5 ? '巴学园资深校友' : '新入园的小朋友'}</p>
          </div>
          
          <div className="w-full flex flex-col gap-4">
            <div className="bg-white/20 p-4 rounded-2xl flex items-center justify-between border border-white/10 hover:border-white/30 transition-all">
              <Star className="w-6 h-6 text-yellow-400 fill-yellow-400" />
              <div className="text-right">
                <div className="font-black text-xl leading-none">{points.toLocaleString()}</div>
                <div className="text-[10px] text-white/60 uppercase tracking-tighter">积分奖励</div>
              </div>
            </div>
            
            <div className="bg-white/20 p-4 rounded-2xl flex items-center justify-between border border-white/10 hover:border-white/30 transition-all">
              <Trophy className="w-6 h-6 text-purple-400" />
              <div className="text-right">
                <div className="font-black text-xl leading-none">{Math.floor(points / 50)}</div>
                <div className="text-[10px] text-white/60 uppercase tracking-tighter">获得奖章</div>
              </div>
            </div>
          </div>

          <nav className="w-full space-y-2 mt-4">
            <NavItem section="dashboard" label="巴学园概览" icon={BookOpen} />
            <NavItem section="characters" label="人物介绍" icon={Users} />
            <NavItem section="vocabulary" label="好词好句" icon={Brain} />
            <NavItem section="journey" label="精读历程" icon={ChevronRight} />
            <NavItem section="quiz" label="知识闯关" icon={GraduationCap} />
            <NavItem section="shop" label="奖品商店" icon={ShoppingBag} />
          </nav>

          <div className="mt-auto w-full pt-8">
            <div className="flex justify-between text-xs mb-2 text-white/50 px-1">
              <span>成长进度</span>
              <span>{points % 100}%</span>
            </div>
            <div className="h-3 w-full bg-black/20 rounded-full overflow-hidden border border-white/5 p-0.5">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${points % 100}%` }}
                className="h-full bg-gradient-to-r from-green-400 to-emerald-500 rounded-full shadow-[0_0_10px_rgba(52,211,153,0.3)]"
              />
            </div>
          </div>
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 p-6 md:p-12 overflow-y-auto custom-scrollbar relative">
          
          <AnimatePresence mode="wait">
            <motion.section
              key={activeSection}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="h-full"
            >
              {/* Header Section */}
              <header className="flex justify-between items-start mb-10">
                <div>
                  <span className="px-4 py-1 bg-white/20 rounded-full text-xs font-bold uppercase tracking-widest mb-3 inline-block border border-white/10">
                    三年级精读挑战
                  </span>
                  <h1 className="text-3xl md:text-5xl font-black drop-shadow-lg">
                    {activeSection === 'dashboard' && '欢迎来到巴学园 🌳'}
                    {activeSection === 'characters' && '遇见好朋友们 👋'}
                    {activeSection === 'vocabulary' && '语言的小宝库 💎'}
                    {activeSection === 'journey' && '每一天的精彩章节 📖'}
                    {activeSection === 'quiz' && '最强头脑挑战 🧠'}
                    {activeSection === 'shop' && '奇妙奖品屋 🎁'}
                  </h1>
                </div>
              </header>

              {/* Dynamic Content */}
              <div className="pb-10">
                {activeSection === 'dashboard' && (
                  <div className="space-y-8">
                    <div className="bg-white/10 p-8 rounded-[32px] border border-white/20 leading-relaxed text-lg text-white/90">
                      这本书讲的是一个叫 <strong className="text-yellow-400">小豆豆</strong> 的调皮小女孩，因为太好动被原来的学校退学，妈妈带她来到了一所 <strong className="text-pink-300 italic">特别奇怪、特别好玩</strong> 的学校—— <strong className="text-cyan-300">巴学园</strong>。
                      <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-white/70">
                        <div className="bg-white/5 p-4 rounded-2xl flex items-center gap-3">
                          <div className="w-10 h-10 bg-blue-500/20 rounded-full flex items-center justify-center text-blue-300">🚃</div>
                          <span>教室竟然是真实的电车！</span>
                        </div>
                        <div className="bg-white/5 p-4 rounded-2xl flex items-center gap-3">
                          <div className="w-10 h-10 bg-green-500/20 rounded-full flex items-center justify-center text-green-300">👂</div>
                          <span>校长会听你讲4小时话哦！</span>
                        </div>
                      </div>
                    </div>

                    {unlockedRewards.length > 0 && (
                      <div className="bg-white/10 p-6 rounded-[32px] border border-white/20">
                        <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                          <Trophy className="w-5 h-5 text-yellow-400" />
                          我的宝藏库 ({unlockedRewards.length})
                        </h3>
                        <div className="flex flex-wrap gap-3">
                          {unlockedRewards.map(id => {
                            const item = REWARDS.find(r => r.id === id);
                            return (
                              <motion.div 
                                key={id}
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center text-2xl border border-white/30 shadow-lg"
                                title={item?.name}
                              >
                                {item?.icon}
                              </motion.div>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div onClick={() => setActiveSection('quiz')} className="cursor-pointer group bg-gradient-to-br from-yellow-400/20 to-orange-500/20 p-6 rounded-3xl border border-yellow-500/20 hover:border-yellow-500/50 transition-all flex flex-col items-center text-center">
                        <div className="w-16 h-16 bg-yellow-400/30 rounded-2xl flex items-center justify-center text-3xl mb-4 group-hover:scale-110 transition-transform">🎯</div>
                        <h3 className="text-xl font-bold mb-2">挑战关卡</h3>
                        <p className="text-xs text-white/60">完成测试赚取积分</p>
                      </div>
                      <div onClick={() => setActiveSection('vocabulary')} className="cursor-pointer group bg-gradient-to-br from-pink-400/20 to-purple-500/20 p-6 rounded-3xl border border-pink-500/20 hover:border-pink-500/50 transition-all flex flex-col items-center text-center">
                        <div className="w-16 h-16 bg-pink-400/30 rounded-2xl flex items-center justify-center text-3xl mb-4 group-hover:scale-110 transition-transform">✨</div>
                        <h3 className="text-xl font-bold mb-2">好词收集</h3>
                        <p className="text-xs text-white/60">丰富你的语言词汇</p>
                      </div>
                      <div onClick={() => setActiveSection('characters')} className="cursor-pointer group bg-gradient-to-br from-cyan-400/20 to-blue-500/20 p-6 rounded-3xl border border-cyan-500/20 hover:border-cyan-500/50 transition-all flex flex-col items-center text-center">
                        <div className="w-16 h-16 bg-cyan-400/30 rounded-2xl flex items-center justify-center text-3xl mb-4 group-hover:scale-110 transition-transform">👥</div>
                        <h3 className="text-xl font-bold mb-2">人物图鉴</h3>
                        <p className="text-xs text-white/60">认识巴学园的朋友们</p>
                      </div>
                    </div>
                  </div>
                )}

                {activeSection === 'characters' && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {CHARACTERS.map((char, i) => (
                      <motion.div
                        key={char.name}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        whileHover={{ 
                          scale: 1.05, 
                          y: -8,
                          transition: { type: "spring", stiffness: 300 }
                        }}
                        transition={{ delay: i * 0.1 }}
                        onClick={() => setSelectedCharacter(char)}
                        className={`p-6 rounded-[32px] border-2 shadow-lg hover:shadow-2xl transition-all cursor-pointer group overflow-hidden relative ${char.color}`}
                      >
                        <div className="absolute top-0 right-0 p-4 text-4xl opacity-10 group-hover:opacity-20 transition-opacity">
                          {char.icon}
                        </div>
                        <div className="w-16 h-16 rounded-2xl bg-white/60 flex items-center justify-center text-4xl mb-4 shadow-sm">
                          {char.icon}
                        </div>
                        <h3 className="text-xl font-bold text-gray-800 mb-2 truncate">{char.name}</h3>
                        <p className="text-sm text-gray-600 line-clamp-3 leading-relaxed">
                          {char.description}
                        </p>
                      </motion.div>
                    ))}
                  </div>
                )}

                {activeSection === 'vocabulary' && (
                  <div className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {VOCABULARY.map((item, i) => (
                        <motion.div
                          key={item.word}
                          initial={{ x: -20, opacity: 0 }}
                          animate={{ x: 0, opacity: 1 }}
                          transition={{ delay: i * 0.1 }}
                          className="bg-white/10 p-6 rounded-3xl border border-white/20 flex flex-col md:item-start gap-6 group hover:bg-white/20 transition-all"
                        >
                          <div className="flex-shrink-0 w-16 h-16 md:w-20 md:h-20 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-2xl flex items-center justify-center shadow-lg group-hover:rotate-6 transition-transform">
                            <span className="text-2xl font-black text-white">字</span>
                          </div>
                          <div>
                            <h3 className="text-2xl font-black text-yellow-300 mb-1">{item.word}</h3>
                            <p className="text-white/80 leading-relaxed">{item.meaning}</p>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                    <div className="bg-white/5 p-8 rounded-[32px] border border-white/10 mt-8">
                      <h4 className="text-lg font-bold mb-4 flex items-center gap-2 text-yellow-400">
                        <Star className="w-5 h-5 fill-current" />
                        佳句赏析
                      </h4>
                      <blockquote className="italic text-xl md:text-2xl font-serif text-white/90 border-l-4 border-yellow-400 pl-6 py-2">
                        “如果你有想做的事情，就一定要去做，不要管别人怎么说。”
                      </blockquote>
                      <p className="mt-4 text-sm text-white/60 text-right">— 校长先生给小豆豆的信赖</p>
                    </div>
                  </div>
                )}

                {activeSection === 'journey' && (
                  <div className="space-y-4">
                    {CHAPTER_NOTES.map((chapter, i) => (
                      <motion.details
                        key={chapter.title}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.05 }}
                        className="group bg-white/5 rounded-2xl border border-white/10 overflow-hidden transition-all hover:bg-white/10"
                      >
                        <summary className="p-5 cursor-pointer flex items-center justify-between font-bold text-lg list-none">
                          <span className="flex items-center gap-4 text-white/90 group-hover:text-white transition-colors">
                            <span className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-xs border border-white/10">{i + 1}</span>
                            {chapter.title}
                          </span>
                          <ChevronRight className="w-5 h-5 group-open:rotate-90 transition-transform text-white/40" />
                        </summary>
                        <div className="p-6 pt-0 border-t border-white/10 bg-white/5 space-y-4">
                          <p className="text-white/80 leading-relaxed font-normal">{chapter.content}</p>
                          <div className="p-4 bg-yellow-400/10 rounded-xl border border-yellow-400/20 flex gap-3 italic text-sm text-yellow-100/80">
                             <Info className="w-5 h-5 flex-shrink-0 text-yellow-400" />
                             <span><strong>道理：</strong>{chapter.lesson}</span>
                          </div>
                        </div>
                      </motion.details>
                    ))}
                  </div>
                )}

                {activeSection === 'quiz' && (() => {
                  const currentQuestion = QUIZ_QUESTIONS[quizIndex] as QuizQuestion;
                  return (
                    <div className="relative h-full flex flex-col animate-in fade-in slide-in-from-bottom-4">
                      <div className="bg-white/10 border border-white/20 rounded-[32px] p-8 md:p-12 mb-8 shadow-inner overflow-hidden relative">
                        <div className="relative z-10">
                          <div className="flex justify-between items-center mb-6">
                             <p className="text-white/60 text-sm font-bold uppercase tracking-wider italic">
                              第 {quizIndex + 1} 题 / 共 {QUIZ_QUESTIONS.length} 题
                            </p>
                            <div className="flex gap-2">
                              <span className="px-3 py-1 bg-purple-500/50 rounded-full text-[10px] font-bold uppercase border border-purple-400/30">
                                {currentQuestion.subject}
                              </span>
                              {currentQuestion.isMultiple && (
                                <span className="px-3 py-1 bg-blue-500/50 rounded-full text-[10px] font-bold uppercase border border-blue-400/30">多选题</span>
                              )}
                            </div>
                          </div>
                          
                          <h3 className="text-2xl md:text-3xl font-black mb-10 leading-tight drop-shadow-md">
                            {currentQuestion.question}
                          </h3>
                          
                          <div className="grid grid-cols-1 gap-4">
                            {currentQuestion.options.map((option, idx) => {
                              const isSelected = selectedOptions.includes(idx);
                              return (
                                <button
                                  key={idx}
                                  onClick={() => {
                                    if (currentQuestion.isMultiple) {
                                      setSelectedOptions(prev => 
                                        prev.includes(idx) ? prev.filter(i => i !== idx) : [...prev, idx]
                                      );
                                    } else {
                                      setSelectedOptions([idx]);
                                    }
                                  }}
                                  className={`group py-5 px-6 rounded-2xl text-left font-bold transition-all border flex items-center gap-4 select-none ${
                                    isSelected 
                                      ? 'bg-yellow-400/30 border-yellow-400 shadow-[0_0_20px_rgba(250,204,21,0.2)]' 
                                      : 'bg-white/5 border-white/10 hover:bg-white/10 hover:border-white/30'
                                  }`}
                                >
                                  <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 border transition-all font-black ${
                                    isSelected ? 'bg-yellow-400 border-yellow-600 text-yellow-900 scale-110 shadow-lg shadow-yellow-500/50' : 'bg-white/10 border-white/20 text-white/40 group-hover:border-white/40'
                                  }`}>
                                    {String.fromCharCode(65 + idx)}
                                  </div>
                                  <span className={isSelected ? 'text-white' : 'text-white/80'}>{option}</span>
                                </button>
                              );
                            })}
                          </div>

                          <div className="mt-10 flex justify-end">
                            <button
                              disabled={selectedOptions.length === 0}
                              onClick={handleQuizAnswer}
                              className="px-12 py-5 bg-white text-purple-700 rounded-full font-black text-xl shadow-2xl hover:scale-105 active:scale-95 transition-all disabled:opacity-50 disabled:grayscale disabled:scale-100 flex items-center gap-2 cursor-pointer"
                            >
                              提交答案
                              <ChevronRight className="w-6 h-6" />
                            </button>
                          </div>
                        </div>

                        {/* Question Background Decoration */}
                        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-64 h-64 bg-yellow-400/10 blur-[100px] rounded-full pointer-events-none" />
                      </div>

                      <div className="flex items-center gap-4 text-white/20 px-4">
                        <span className="flex-1 h-[1px] bg-white/10"></span>
                        <p className="text-[10px] tracking-widest uppercase italic font-black">加油，探险家！✨</p>
                        <span className="flex-1 h-[1px] bg-white/10"></span>
                      </div>

                      {/* Feedback Overlay */}
                      <AnimatePresence>
                        {showFeedback && (
                          <motion.div 
                            initial={{ opacity: 0, backdropFilter: 'blur(0px)' }}
                            animate={{ opacity: 1, backdropFilter: 'blur(12px)' }}
                            exit={{ opacity: 0, backdropFilter: 'blur(0px)' }}
                            className={`absolute inset-0 z-50 rounded-[40px] flex flex-col items-center justify-center text-center p-6 md:p-8 ${
                              showFeedback === 'correct' ? 'bg-emerald-500/80' : 'bg-rose-500/80'
                            }`}
                          >
                            <motion.div 
                              initial={{ y: 50, opacity: 0, scale: 0.9 }}
                              animate={{ y: 0, opacity: 1, scale: 1 }}
                              className="bg-white/10 backdrop-blur-3xl p-8 md:p-12 rounded-[48px] border border-white/40 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.3)] max-w-xl w-full"
                            >
                              <div className="text-9xl mb-8 filter drop-shadow-2xl">
                                {showFeedback === 'correct' ? '🌟' : '💭'}
                              </div>
                              <h2 className="text-4xl md:text-6xl font-black mb-6 tracking-tight text-white drop-shadow-md">
                                {showFeedback === 'correct' ? '太棒了！' : '加油哦！'}
                              </h2>
                              <p className="text-xl md:text-2xl mb-8 text-white/90 font-bold">
                                {showFeedback === 'correct' 
                                  ? `恭喜你获得了 +50 探险积分！` 
                                  : `别着急，再仔细回想一下書中的情節。`}
                              </p>
                              
                              <div className="bg-black/20 p-6 rounded-3xl border border-white/20 mb-10 text-sm md:text-base text-white/90 leading-relaxed shadow-inner">
                                <p className="font-black text-yellow-300 mb-3 flex items-center justify-center gap-2 uppercase tracking-widest text-xs">
                                  <Info className="w-4 h-4" /> 知识卡片
                                </p>
                                {currentQuestion.explanation}
                              </div>

                              <button 
                                onClick={nextQuestion}
                                className="w-full py-6 bg-white text-emerald-900 rounded-3xl text-2xl font-black shadow-2xl hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-3 cursor-pointer"
                              >
                                {quizIndex < QUIZ_QUESTIONS.length - 1 ? '继续闯关' : '领取荣誉'}
                                <ChevronRight className="w-8 h-8" />
                              </button>
                            </motion.div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })()}

                {activeSection === 'shop' && (
                  <div className="space-y-8">
                    <div className="bg-yellow-400/10 p-6 rounded-3xl border border-yellow-400/30 flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-yellow-400 rounded-full flex items-center justify-center text-2xl shadow-lg">⭐</div>
                        <div>
                          <p className="text-sm text-yellow-100/60 font-bold uppercase">当前探险积分</p>
                          <h3 className="text-3xl font-black text-yellow-400">{points.toLocaleString()}</h3>
                        </div>
                      </div>
                      <p className="text-xs text-white/50 italic max-w-[200px] text-right">
                        正确回答问题可以获得积分，快去攒积分换取精美礼品吧！
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                      {REWARDS.map((item, i) => {
                        const isUnlocked = unlockedRewards.includes(item.id);
                        const canAfford = points >= item.cost;
                        
                        return (
                          <motion.div
                            key={item.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.05 }}
                            className={`p-6 rounded-[32px] border-2 transition-all relative overflow-hidden group ${
                              isUnlocked 
                                ? 'bg-emerald-500/10 border-emerald-500/50 grayscale-0' 
                                : 'bg-white/10 border-white/10 hover:bg-white/20'
                            }`}
                          >
                            <div className="flex flex-col items-center text-center">
                              <div className={`w-20 h-20 rounded-2xl flex items-center justify-center text-4xl mb-4 shadow-xl transition-transform group-hover:scale-110 ${
                                isUnlocked ? 'bg-emerald-500/30' : 'bg-white/10'
                              }`}>
                                {item.icon}
                              </div>
                              <h3 className="text-lg font-black mb-1">{item.name}</h3>
                              <p className="text-xs text-white/60 mb-4 line-clamp-2">{item.description}</p>
                              
                              <div className="mt-auto w-full">
                                {isUnlocked ? (
                                  <div className="py-2 px-4 bg-emerald-500/20 text-emerald-300 rounded-full text-xs font-bold flex items-center justify-center gap-2">
                                    <Star className="w-3 h-3 fill-current" /> 已解锁
                                  </div>
                                ) : (
                                  <button
                                    disabled={!canAfford}
                                    onClick={() => buyItem(item.id, item.cost)}
                                    className={`w-full py-2 px-4 rounded-full text-sm font-black transition-all flex items-center justify-center gap-2 ${
                                      canAfford 
                                        ? 'bg-yellow-400 text-yellow-900 shadow-lg shadow-yellow-500/30 hover:scale-105 active:scale-95' 
                                        : 'bg-white/10 text-white/40 cursor-not-allowed'
                                    }`}
                                  >
                                    <Star className="w-4 h-4" /> {item.cost} 积分
                                  </button>
                                )}
                              </div>
                            </div>
                            
                            {isUnlocked && (
                              <div className="absolute -top-6 -right-6 w-12 h-12 bg-emerald-500 rotate-45 flex items-end justify-center pb-1">
                                <Trophy className="w-3 h-3 text-white -rotate-45" />
                              </div>
                            )}
                          </motion.div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            </motion.section>
          </AnimatePresence>

          {/* Character Modal */}
          <AnimatePresence>
            {selectedCharacter && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
                onClick={() => setSelectedCharacter(null)}
              >
                <motion.div
                  initial={{ scale: 0.9, y: 20, opacity: 0 }}
                  animate={{ scale: 1, y: 0, opacity: 1 }}
                  exit={{ scale: 0.9, y: 20, opacity: 0 }}
                  className={`max-w-2xl w-full rounded-[40px] border-4 shadow-2xl overflow-hidden relative ${selectedCharacter.color}`}
                  onClick={(e) => e.stopPropagation()}
                >
                  <button 
                    onClick={() => setSelectedCharacter(null)}
                    className="absolute top-6 right-6 p-2 bg-white/50 hover:bg-white rounded-full transition-colors text-gray-800"
                  >
                    <X className="w-6 h-6" />
                  </button>

                  <div className="p-8 md:p-12">
                    <div className="flex flex-col md:flex-row gap-8 items-center md:items-start text-center md:text-left">
                      <div className="w-32 h-32 md:w-40 md:h-40 rounded-[32px] bg-white flex items-center justify-center text-7xl shadow-xl flex-shrink-0">
                        {selectedCharacter.icon}
                      </div>
                      <div className="flex-1">
                        <h2 className="text-4xl font-black text-gray-800 mb-4">{selectedCharacter.name}</h2>
                        <div className="space-y-6">
                          <div>
                            <h4 className="text-xs font-black uppercase tracking-widest text-gray-400 mb-2">角色简介</h4>
                            <p className="text-lg text-gray-700 leading-relaxed font-bold">
                              {selectedCharacter.description}
                            </p>
                          </div>
                          
                          <div className="bg-white/40 p-6 rounded-3xl border border-white/60 shadow-inner">
                            <h4 className="text-xs font-black uppercase tracking-widest text-gray-400 mb-3 flex items-center gap-2">
                              <Star className="w-4 h-4 fill-yellow-500 text-yellow-500" />
                              精彩趣事
                            </h4>
                            <p className="text-gray-700 leading-relaxed italic">
                              “{selectedCharacter.funFact}”
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Floating Background Effects */}
          <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-pink-400/20 blur-[120px] rounded-full pointer-events-none" />
          <div className="absolute -top-20 -left-20 w-64 h-64 bg-blue-400/20 blur-[100px] rounded-full pointer-events-none" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-purple-500/10 blur-[150px] rounded-full pointer-events-none" />
        </main>
      </div>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 8px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(255, 255, 255, 0.05);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(255, 255, 255, 0.2);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(255, 255, 255, 0.3);
        }
      `}</style>
    </div>
  );
}
