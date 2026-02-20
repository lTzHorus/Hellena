/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, useScroll, useTransform, AnimatePresence } from "motion/react";
import { Flower, Heart, Sparkles, Wind, Calendar, Users, Leaf, Star, MessageCircleHeart } from "lucide-react";
import { useRef, useState } from "react";

const THANK_YOU_MESSAGES = [
  "Obrigado por fazer parte do nosso jardim!",
  "Sua presença floresce alegria em nossos corações.",
  "Gratidão por celebrar a vida da Hellena conosco.",
  "Cada gesto de carinho é uma semente de amor que plantamos.",
  "Obrigado por regar nossa espera com tanto afeto.",
  "Nosso jardim está mais colorido com o seu carinho.",
  "Agradecemos por compartilhar este florescer conosco.",
  "Sua amizade é a flor mais bela do nosso jardim.",
  "Obrigado por estar presente neste momento de luz.",
  "Gratidão imensa por todo o amor enviado à Hellena."
];

const FadeInView = ({ children, delay = 0 }: { children: React.ReactNode, delay?: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 15 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-50px" }}
    transition={{ duration: 0.6, delay, ease: "easeOut" }}>
    {children}
  </motion.div>
);

export default function App() {
  const containerRef = useRef(null);
  const [currentMessage, setCurrentMessage] = useState<string | null>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const heroOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.2], [1, 0.95]);
  const leafRotate = useTransform(scrollYProgress, [0, 1], [0, 180]);

  const showRandomMessage = () => {
    const randomIndex = Math.floor(Math.random() * THANK_YOU_MESSAGES.length);
    setCurrentMessage(THANK_YOU_MESSAGES[randomIndex]);
  };

  return (
    <div ref={containerRef} className="min-h-screen font-serif selection:bg-rose-100 selection:text-rose-900 overflow-x-hidden bg-[#fdfaf6]">
      {/* Hero Section - Ultra Compact & High Effect */}
      <header className="relative h-[75vh] flex flex-col items-center justify-center overflow-hidden floral-gradient px-4">
        <motion.div style={{ opacity: heroOpacity, scale: heroScale }} className="absolute inset-0 z-0">
          <motion.div 
            animate={{ y: [0, 20, 0], x: [0, 10, 0] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-[10%] left-[5%] opacity-5">
            <Flower size={60} className="text-rose-400" />
          </motion.div>
          <motion.div 
            style={{ rotate: leafRotate }}
            className="absolute bottom-[15%] right-[5%] opacity-5">
            <Leaf size={50} className="text-emerald-300" />
          </motion.div>
        </motion.div>

        <div className="text-center z-10 space-y-2">
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 100, damping: 15 }}
            className="flex justify-center">
            <div className="bg-white/40 p-3 rounded-full backdrop-blur-sm border border-rose-100 shadow-sm">
              <Flower className="w-8 h-8 text-rose-500" />
            </div>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            lang="pt"
            translate="no"
            className="text-5xl md:text-7xl font-display text-rose-900 tracking-tighter">
            Hellena 
          </motion.h1>
          
          <motion.div 
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="flex items-center justify-center gap-6 text-rose-600/60">
            <div className="h-px w-16 bg-rose-200" />
            <span lang="pt" translate="no" className="uppercase tracking-[0.5em] text-[20px] font-sans font-black">Jardim das Flores</span>
            <div className="h-px w-16 bg-rose-200" />
          </motion.div>

          <motion.h2 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="text-2xl md:text-4xl text-emerald-800 italic font-light">
            O Florescer da Vida
          </motion.h2>

          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
            className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <div className="flex items-center gap-1.5 bg-rose-50/80 px-3 py-1 rounded-full border border-rose-100 text-[11px] font-sans font-bold text-rose-700 uppercase tracking-wider">
              <Users className="w-3 h-3" />
              <span>Jemerson & Yasmin</span>
            </div>
            <div className="flex items-center gap-1.5 bg-emerald-50/80 px-3 py-1 rounded-full border border-emerald-100 text-[11px] font-sans font-bold text-emerald-700 uppercase tracking-wider">
              <Calendar className="w-3 h-3" />
              <span>15.03.2026</span>
            </div>
          </motion.div>
        </div>

        {/* Floating Sparkles */}
        <AnimatePresence>
          {[...Array(15)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute text-rose-300/30"
              initial={{ 
                x: Math.random() * 100 + "%", 
                y: Math.random() * 100 + "%",
                scale: 0
              }}
              animate={{ 
                scale: [0, 1, 0],
                y: ["0%", "-10%", "0%"],
                opacity: [0, 0.6, 0]
              }}
              transition={{ 
                duration: 4 + Math.random() * 4, 
                repeat: Infinity, 
                delay: Math.random() * 5
              }}>
              <Star size={8 + Math.random() * 12} fill="currentColor" />
            </motion.div>
          ))}
        </AnimatePresence>
      </header>

      {/* Main Content - Espaçamento Ajustado (mais compacto) */}
      <main className="max-w-3xl mx-auto space-y-4 px-4">
        {/* Message Card - Grudado no Hero */}
        <FadeInView>
          <motion.div
            whileHover={{ y: -5 }}
            className="bg-white rounded-3xl p-8 shadow-xl shadow-rose-100/30 border border-rose-50 relative overflow-hidden text-center -mt-24">
            <div className="absolute top-0 left-0 p-4 opacity-[0.03] rotate-12">
              <Flower size={150} />
            </div>
            
            <Heart className="w-6 h-6 text-rose-400 mx-auto mb-3" />
            <h3 className="text-xl md:text-2xl text-rose-950 mb-3 font-display">Um Novo Capítulo</h3>
            <div className="space-y-2 text-base md:text-lg text-emerald-950/70 italic leading-tight">
              <p>Como uma semente que brota silenciosa, a Hellena está chegando para colorir nosso jardim com o mais puro amor.</p>
              <p>Este é um tempo de espera doce, onde cada pétala que se abre nos lembra da beleza da vida que se renova.</p>
            </div>
          </motion.div>
        </FadeInView>

        {/* Ritual Card - Compacto */}
        <FadeInView delay={0.1}>
          <motion.div 
            whileHover={{ scale: 1.01 }}
            className="bg-emerald-950 text-emerald-50 rounded-3xl p-8 relative overflow-hidden shadow-2xl">
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
              className="absolute -bottom-10 -right-10 opacity-10 text-rose-300">
              <Flower size={200} />
            </motion.div>

            <div className="relative z-10 space-y-3">
              <div className="flex items-center gap-2 text-[9px] uppercase tracking-[0.4em] text-rose-300 font-sans font-black">
                <Sparkles className="w-3 h-3" />
                <span>Ritual de Bem-Estar</span>
              </div>
              
              <h4 className="text-2xl md:text-3xl font-display italic">Puro Relaxamento</h4>
              
              <div className="h-px w-full bg-emerald-800/50" />
              
              <p className="text-base md:text-xl leading-relaxed italic text-emerald-100/90 font-light">
                "Em água bem quente, dissolva a porção dos sais e mergulhe os pés por 15 a 20 minutos (ou até a água esfriar). Deixando envolver você em um ritual de puro relaxamento!"
              </p>

              <div className="pt-1 flex items-center gap-2 text-emerald-400/40 text-[9px] uppercase tracking-widest font-sans">
                <Wind className="w-3 h-3" />
                <span>Respire e sinta a natureza</span>
              </div>
            </div>
          </motion.div>
        </FadeInView>

        {/* Gratitude Section - Compacta */}
        <FadeInView delay={0.2}>
          <div className="bg-rose-50/50 rounded-3xl p-6 border border-rose-100 text-center space-y-4">
            <div className="space-y-1">
              <h3 className="text-xl md:text-2xl text-rose-900 font-display">Mensagem de Gratidão</h3>
              <p className="text-xs text-rose-700/60 font-sans uppercase tracking-widest">Clique para receber um carinho</p>
            </div>

            <div className="min-h-[80px] flex items-center justify-center">
              <AnimatePresence mode="wait">
                {currentMessage ? (
                  <motion.p
                    key={currentMessage}
                    initial={{ opacity: 0, scale: 0.9, y: 10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 1.1, y: -10 }}
                    className="text-lg md:text-xl text-emerald-900 italic font-medium leading-tight">
                    "{currentMessage}"
                  </motion.p>
                ) : (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-rose-300/50">
                    <MessageCircleHeart size={40} strokeWidth={1} />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={showRandomMessage}
              className="bg-rose-500 text-white px-8 py-3 rounded-full font-sans font-bold text-xs uppercase tracking-[0.2em] shadow-lg shadow-rose-200 hover:bg-rose-600 transition-colors flex items-center gap-2 mx-auto">
              <Sparkles size={16} />
              Ver Mensagem
            </motion.button>
          </div>
        </FadeInView>
      </main>

      {/* Footer - Minimal */}
      <footer className="py-6 text-center border-t border-rose-100/50 bg-white/50 mt-2">
        <motion.div 
          animate={{ y: [0, -3, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="inline-block">
          <Heart className="w-3 h-3 text-rose-400" fill="currentColor" />
        </motion.div>
        <p className="text-rose-900/30 font-sans text-[9px] tracking-[0.4em] uppercase mt-1">
          Jardim da Hellena • 2026
        </p>
      </footer>
    </div>
  );
}