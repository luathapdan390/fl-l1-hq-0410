/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Volume2, Image as ImageIcon, Trophy, Zap, User, ArrowRight, ShieldAlert } from 'lucide-react';
import confetti from 'canvas-confetti';

// --- DATA BÀI TẬP ---
const MATCHING_DATA = [
  { id: 1, name: "Sam", description: "The farmer" },
  { id: 2, name: "Jill", description: "The girl reading the map" },
  { id: 3, name: "Paul", description: "The boy cooking and wearing a scarf" },
  { id: 4, name: "David", description: "The boy next to the rucksack" },
  { id: 5, name: "Jane", description: "The girl wearing purple sweater" },
];

export default function App() {
  const [studentName, setStudentName] = useState('');
  const [isStarted, setIsStarted] = useState(false);
  const [names, setNames] = useState<string[]>([]);
  const [matches, setMatches] = useState<Record<string, string>>({});
  const [isFinished, setIsFinished] = useState(false);
  const [score, setScore] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  // Khởi tạo danh sách tên ngẫu nhiên
  useEffect(() => {
    setNames([...MATCHING_DATA.map(d => d.name)].sort(() => Math.random() - 0.5));
  }, []);

  // Anti-cheat: Detect fullscreen exit
  useEffect(() => {
    const handleFullscreenChange = () => {
      if (!document.fullscreenElement && isStarted && !isFinished) {
        setIsStarted(false);
        setMatches({});
        setScore(0);
      }
    };

    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, [isStarted, isFinished]);

  const startMission = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!studentName.trim()) return;

    // Set started first to ensure UI transitions
    setIsStarted(true);

    try {
      // Request fullscreen on the whole document to avoid ref issues
      if (document.documentElement.requestFullscreen) {
        await document.documentElement.requestFullscreen();
      }
    } catch (err) {
      console.warn("Fullscreen request failed (expected in some preview environments):", err);
      // We already set isStarted to true, so the user can still play
    }
  };

  const selectMatch = (name: string, description: string) => {
    if (isFinished) return;
    const newMatches = { ...matches, [description]: name };
    setMatches(newMatches);
  };

  const handleSubmit = () => {
    if (isFinished) return;
    
    let correctCount = 0;
    MATCHING_DATA.forEach(item => {
      if (matches[item.description] === item.name) correctCount++;
    });

    const finalScore = (10 * correctCount) / MATCHING_DATA.length;
    setScore(finalScore);
    setIsFinished(true);

    if (correctCount === MATCHING_DATA.length) {
      confetti({ 
        particleCount: 150, 
        spread: 70, 
        origin: { y: 0.6 }, 
        colors: ['#22d3ee', '#ec4899', '#a855f7'] 
      });
    }
  };

  if (!isStarted) {
    return (
      <div className="min-h-screen bg-[#0f1129] flex items-center justify-center p-4 font-sans selection:bg-cyan-500/30">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-md w-full bg-[#1a1c3d] p-8 rounded-[2.5rem] border border-white/10 shadow-2xl text-center"
        >
          <div className="w-20 h-20 bg-gradient-to-tr from-cyan-500 to-purple-600 rounded-3xl mx-auto mb-6 flex items-center justify-center shadow-[0_0_30px_rgba(34,211,238,0.3)]">
            <ShieldAlert className="text-white" size={40} />
          </div>
          
          <h1 className="text-3xl font-black bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent italic mb-2">
            MISSION ACCESS
          </h1>
          <p className="text-gray-400 text-sm mb-8 font-medium">Identity verification required to initiate sequence.</p>

          <form onSubmit={startMission} className="space-y-4">
            <div className="relative group">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-cyan-400 transition-colors" size={18} />
              <input 
                type="text" 
                placeholder="ENTER AGENT NAME..."
                value={studentName}
                onChange={(e) => setStudentName(e.target.value)}
                className="w-full bg-[#0f1129] border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-sm font-bold tracking-widest focus:outline-none focus:border-cyan-400/50 focus:ring-4 focus:ring-cyan-400/10 transition-all uppercase text-cyan-400 placeholder:text-gray-600"
                autoFocus
              />
            </div>
            
            <button 
              type="submit"
              disabled={!studentName.trim()}
              className="w-full group bg-white text-[#0f1129] py-4 rounded-2xl font-black uppercase tracking-widest text-xs flex items-center justify-center gap-2 hover:bg-cyan-400 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Initiate Mission
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </form>

          <div className="mt-8 pt-6 border-t border-white/5">
            <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest leading-relaxed">
              Security Protocol: Fullscreen mode will be engaged. <br/> Exiting fullscreen will reset your progress.
            </p>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div ref={containerRef} className="min-h-screen bg-[#0f1129] text-white p-4 font-sans selection:bg-cyan-500/30 overflow-y-auto">
      {/* Header: Cyber Style */}
      <header className="max-w-5xl mx-auto flex justify-between items-center mb-8 bg-[#1a1c3d] p-6 rounded-3xl border border-white/10 shadow-[0_0_20px_rgba(79,70,229,0.2)]">
        <div>
          <h1 className="text-3xl font-black bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 bg-clip-text text-transparent italic tracking-tighter">
            CYBER MATCHING v1.0
          </h1>
          <div className="flex items-center gap-2">
            <p className="text-cyan-400/60 text-xs font-bold uppercase tracking-[0.2em]">Agent: {studentName}</p>
            <div className="w-1 h-1 rounded-full bg-cyan-400 animate-pulse" />
          </div>
        </div>
        <div className="flex gap-4">
            <div className="text-right">
                <p className="text-[10px] text-gray-500 uppercase font-bold">Progress</p>
                <div className="flex gap-1 mt-1">
                    {MATCHING_DATA.map((_, i) => (
                        <div key={i} className={`w-6 h-1.5 rounded-full ${Object.keys(matches).length > i ? 'bg-cyan-400' : 'bg-white/10'}`} />
                    ))}
                </div>
            </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Media Intelligence */}
        <div className="lg:col-span-7 space-y-6">
          {/* Audio Player */}
          <div className="group bg-[#161837] p-4 rounded-3xl border border-white/5 hover:border-cyan-500/50 transition-all shadow-xl">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-cyan-500/20 rounded-lg text-cyan-400">
                <Volume2 size={20} />
              </div>
              <span className="text-sm font-black uppercase tracking-widest text-gray-400">Audio Intelligence Feed</span>
            </div>
            <iframe 
              src="https://drive.google.com/file/d/1dr9KWKA5Z2hGvVkVu3QMjTX-ZdrgLWBF/preview" 
              className="w-full h-[100px] rounded-2xl border-none opacity-80 hover:opacity-100 transition-opacity"
              allow="autoplay"
              title="Audio Feed"
            />
          </div>

          {/* Map Image */}
          <div className="relative group bg-[#161837] p-2 rounded-3xl border border-white/5 overflow-hidden shadow-2xl">
            <div className="absolute top-4 left-4 z-10 px-3 py-1 bg-black/60 backdrop-blur-md rounded-full border border-white/10 flex items-center gap-2">
                <ImageIcon size={14} className="text-purple-400" />
                <span className="text-[10px] font-bold uppercase">Satellite View</span>
            </div>
            <img 
              src="https://i.ibb.co/jk9HB2SS/Screen-Shot-2026-04-10-at-17-15-13.png" 
              alt="Mission Map" 
              referrerPolicy="no-referrer"
              className="w-full h-auto rounded-2xl grayscale-[20%] group-hover:grayscale-0 transition-all duration-700"
            />
          </div>
        </div>

        {/* Right Column: Interactive Zone */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-[#1a1c3d] p-6 rounded-3xl border border-white/10 shadow-2xl h-full">
            <h3 className="text-xl font-black mb-6 flex items-center gap-2">
              <Zap className="text-yellow-400 fill-yellow-400" size={20} />
              LINK DATA NODES
            </h3>

            <div className="space-y-4">
              {MATCHING_DATA.map((item) => (
                <div key={item.id} className="space-y-2">
                  <div className="p-4 bg-[#0f1129] border border-white/5 rounded-2xl flex flex-col gap-3">
                    <p className="text-sm font-medium text-gray-300 italic">"{item.description}"</p>
                    
                    <div className="flex flex-wrap gap-2">
                      {names.map(name => (
                        <button
                          key={name}
                          disabled={isFinished}
                          onClick={() => selectMatch(name, item.description)}
                          className={`px-4 py-2 rounded-xl text-xs font-black tracking-wider transition-all border-2 
                            ${matches[item.description] === name 
                              ? 'bg-cyan-500 border-cyan-400 text-white shadow-[0_0_15px_rgba(34,211,238,0.4)]' 
                              : 'bg-white/5 border-transparent text-gray-400 hover:border-white/20'}`}
                        >
                          {name.toUpperCase()}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {!isFinished && (
              <button
                onClick={handleSubmit}
                disabled={Object.keys(matches).length < MATCHING_DATA.length}
                className={`w-full mt-6 py-4 rounded-2xl font-black uppercase tracking-widest text-sm transition-all
                  ${Object.keys(matches).length === MATCHING_DATA.length
                    ? 'bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-400 hover:to-purple-500 shadow-[0_0_20px_rgba(34,211,238,0.3)]'
                    : 'bg-white/5 text-gray-500 cursor-not-allowed border border-white/5'}`}
              >
                Submit Mission
              </button>
            )}

            <AnimatePresence>
              {isFinished && (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="mt-8 p-6 bg-gradient-to-br from-purple-600 to-indigo-700 rounded-2xl text-center shadow-[0_10px_30px_rgba(0,0,0,0.5)] border border-white/20"
                >
                  <Trophy className="mx-auto mb-2 text-yellow-300" size={48} />
                  <h2 className="text-2xl font-black uppercase tracking-tighter mb-1">Mission Completed!</h2>
                  <p className="text-purple-200 text-sm mb-4">Agent: {studentName}</p>
                  <p className="text-white text-lg font-black mb-4">Integrity Level: {score}/10 Nodes Verified</p>
                  <button 
                    onClick={() => window.location.reload()}
                    className="w-full bg-white text-indigo-900 font-black py-3 rounded-xl hover:bg-cyan-400 transition-colors uppercase tracking-widest text-xs"
                  >
                    Re-sync System
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </main>

      <footer className="max-w-5xl mx-auto mt-12 text-center">
        <p className="text-[10px] text-gray-600 font-bold uppercase tracking-[0.5em]">System secured by CMDR LE TRUONG • 2026</p>
      </footer>
    </div>
  );
}

