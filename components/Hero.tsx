import React from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { WHATSAPP_URL } from '../constants';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden bg-slate-900">
      {/* Background Image Container */}
      <div className="absolute inset-0 z-0">
        {/* IMAGEM PRINCIPAL - Substitua a URL abaixo pela sua foto enviada (ex: /assets/motor-capa.jpg) */}
        <img 
          src="https://images.unsplash.com/photo-1649038780045-235e4b6e40b4?q=80&w=2670&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
          alt="Motor de portão eletrônico residencial com casa moderna ao fundo" 
          className="w-full h-full object-cover"
        />
        
        {/* Camada de Ambientação (Color Grading): Tinge a foto com o verde da marca */}
        <div className="absolute inset-0 bg-emerald-900/40 mix-blend-multiply"></div>
        
        {/* Camada de Contraste e Profundidade: Garante leitura do texto */}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-900/85 to-slate-900/30"></div>
        
        {/* Overlay Tecnológico (Grid Abstrato) */}
        <div className="absolute inset-0 opacity-20 bg-[linear-gradient(rgba(16,185,129,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(16,185,129,0.1)_1px,transparent_1px)] bg-[size:40px_40px] mix-blend-overlay"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center md:text-left w-full">
        <div className="md:w-2/3 lg:w-1/2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-xs font-semibold mb-6 animate-fade-in-up backdrop-blur-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            Tecnologia de Ponta em Automação
          </div>
          
          <h1 className="text-4xl md:text-6xl font-extrabold text-white tracking-tight leading-tight mb-6 drop-shadow-lg">
            Segurança e <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-300">Agilidade</span> para seu ambiente
          </h1>
          
          <p className="text-lg md:text-xl text-slate-200 mb-8 leading-relaxed max-w-2xl drop-shadow-md font-medium">
            Transforme o acesso à sua casa com o motor que une design moderno e potência industrial. Silencioso, rápido e blindado contra falhas.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <a 
              href="#produtos"
              className="bg-emerald-600 hover:bg-emerald-500 text-white px-8 py-4 rounded-lg font-bold text-lg shadow-[0_0_20px_rgba(16,185,129,0.4)] hover:shadow-[0_0_30px_rgba(16,185,129,0.6)] transition-all flex items-center justify-center gap-2 border border-emerald-500/50"
            >
              Ver Modelos
              <ArrowRight className="w-5 h-5" />
            </a>
            <a 
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-slate-900/60 hover:bg-slate-800 text-white border border-slate-600 hover:border-emerald-500/50 px-8 py-4 rounded-lg font-bold text-lg transition-all backdrop-blur-md"
            >
              Falar com Especialista
            </a>
          </div>

          <div className="mt-12 flex items-center gap-6 justify-center md:justify-start text-slate-300 text-sm font-medium">
            <div className="flex items-center gap-2 bg-slate-900/40 px-3 py-1.5 rounded-full border border-slate-700/50 backdrop-blur-sm">
              <CheckCircle2 className="w-5 h-5 text-emerald-400" />
              <span>Instalação Rápida</span>
            </div>
            <div className="flex items-center gap-2 bg-slate-900/40 px-3 py-1.5 rounded-full border border-slate-700/50 backdrop-blur-sm">
              <CheckCircle2 className="w-5 h-5 text-emerald-400" />
              <span>Garantia Total</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;