import React from 'react';
import { MessageCircle, CheckCircle, ArrowRight, Phone } from 'lucide-react';
import { WHATSAPP_URL } from '../constants';

const LocationSection: React.FC = () => {
  return (
    <section id="orcamento" className="py-24 bg-gradient-to-br from-emerald-50 to-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-emerald-100/30 skew-x-12 transform translate-x-20"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-emerald-100">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            
            {/* Content Side */}
            <div className="p-10 md:p-14 flex flex-col justify-center">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-700 text-xs font-bold uppercase tracking-wide w-fit mb-6">
                <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
                Atendimento Imediato
              </div>
              
              <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-6 leading-tight">
                Gostaria de um <span className="text-emerald-600">orçamento?</span>
              </h2>
              
              <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                Não perca tempo com equipamentos que travam. Entre em contato agora mesmo e descubra qual é o motor ideal para a sua segurança e conforto.
              </p>

              <div className="space-y-4 mb-10">
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-6 h-6 text-emerald-500 flex-shrink-0" />
                  <span className="text-slate-700 font-medium">Orçamento sem compromisso</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-6 h-6 text-emerald-500 flex-shrink-0" />
                  <span className="text-slate-700 font-medium">Técnicos especializados prontos para atender</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-6 h-6 text-emerald-500 flex-shrink-0" />
                  <span className="text-slate-700 font-medium">Melhor custo-benefício do mercado</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <a 
                  href={WHATSAPP_URL}
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex-1 bg-emerald-600 hover:bg-emerald-500 text-white text-center font-bold py-4 px-8 rounded-xl transition-all shadow-lg hover:shadow-emerald-500/30 hover:-translate-y-1 flex items-center justify-center gap-3"
                >
                  <MessageCircle className="w-6 h-6" />
                  Solicitar Orçamento
                </a>
              </div>
            </div>

            {/* Visual Side */}
            <div className="bg-slate-900 relative min-h-[400px] lg:min-h-full flex items-center justify-center p-10 overflow-hidden group">
              {/* Abstract Background */}
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-slate-800 to-slate-950"></div>
              <div className="absolute inset-0 opacity-20 bg-[linear-gradient(45deg,rgba(16,185,129,0.1)_1px,transparent_1px)] bg-[size:20px_20px]"></div>
              
              <div className="relative z-10 text-center">
                 <div className="w-24 h-24 bg-emerald-500 rounded-full mx-auto mb-6 flex items-center justify-center shadow-[0_0_30px_rgba(16,185,129,0.4)] group-hover:scale-110 transition-transform duration-500">
                    <Phone className="w-10 h-10 text-white" />
                 </div>
                 <h3 className="text-2xl font-bold text-white mb-2">Fale com um Especialista</h3>
                 <p className="text-emerald-100 mb-6">Tire suas dúvidas técnicas agora.</p>
                 <a 
                    href={WHATSAPP_URL}
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-white font-bold hover:text-emerald-400 transition-colors border-b-2 border-emerald-500 pb-1"
                 >
                    Iniciar conversa <ArrowRight className="w-4 h-4" />
                 </a>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default LocationSection;