import React from 'react';
import { Shield, Facebook, Instagram, Linkedin, MapPin, Mail, Phone } from 'lucide-react';
import { NAV_LINKS, COMPANY_ADDRESS, COMPANY_EMAIL, WHATSAPP_URL } from '../constants';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="contato" className="bg-slate-950 text-slate-400 pt-16 pb-8 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* Brand Info */}
          <div>
            <div className="flex items-center mb-6">
              <svg viewBox="0 0 500 200" fill="white" xmlns="http://www.w3.org/2000/svg" className="h-12 w-auto">
                {/* Outer Roof */}
                <path d="M250 10 L130 60 L130 110 L145 110 L145 68 L250 25 L355 68 L355 110 L370 110 L370 60 Z" />
                {/* Inner Roof */}
                <path d="M250 35 L170 65 L170 110 L185 110 L185 73 L250 48 L315 73 L315 110 L330 110 L330 65 Z" />
                {/* Roller Door Frame */}
                <rect x="195" y="75" width="110" height="35" fill="none" stroke="white" strokeWidth="8" />
                {/* Roller Door Lines */}
                <rect x="200" y="80" width="100" height="4" />
                <rect x="200" y="90" width="100" height="4" />
                <rect x="200" y="100" width="100" height="4" />
                {/* Bottom Line */}
                <rect x="100" y="110" width="300" height="8" />
                {/* Text GARCIA PORT */}
                <text x="250" y="160" fontFamily="Arial, sans-serif" fontWeight="900" fontSize="52" textAnchor="middle" letterSpacing="0.05em">GARCIA PORT</text>
                {/* Text MANUTENÇÃO */}
                <text x="250" y="185" fontFamily="Arial, sans-serif" fontWeight="600" fontSize="18" textAnchor="middle" letterSpacing="0.4em">MANUTENÇÃO</text>
              </svg>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              Líder em automação de portões e segurança. Trazendo tecnologia e conforto para sua residência ou empresa com o melhor custo-benefício do mercado.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-slate-400 hover:text-white hover:bg-emerald-600 p-2 rounded-full transition-all">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-slate-400 hover:text-white hover:bg-emerald-600 p-2 rounded-full transition-all">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-slate-400 hover:text-white hover:bg-emerald-600 p-2 rounded-full transition-all">
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6">Navegação</h4>
            <ul className="space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-slate-400 hover:text-emerald-400 text-sm transition-colors flex items-center gap-2 group">
                    <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></span>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6">Fale Conosco</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-sm text-slate-400">
                <MapPin className="h-5 w-5 text-emerald-500 flex-shrink-0" />
                <span>{COMPANY_ADDRESS}</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-slate-400">
                <Mail className="h-5 w-5 text-emerald-500 flex-shrink-0" />
                <a href={`mailto:${COMPANY_EMAIL}`} className="hover:text-emerald-400 transition-colors">{COMPANY_EMAIL}</a>
              </li>
              <li className="flex items-center gap-3 text-sm text-slate-400">
                <Phone className="h-5 w-5 text-emerald-500 flex-shrink-0" />
                <span>(11) 99346-8712</span>
              </li>
            </ul>
          </div>

          {/* Newsletter / CTA */}
          <div>
             <h4 className="text-white font-bold text-lg mb-6">Atendimento</h4>
             <p className="text-slate-400 text-sm mb-4">
               Precisa de suporte técnico ou quer agendar uma visita?
             </p>
             <a 
               href={WHATSAPP_URL}
               target="_blank" 
               rel="noopener noreferrer"
               className="inline-block w-full text-center bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3 px-4 rounded-lg transition-all shadow-lg hover:shadow-emerald-500/20 transform hover:-translate-y-0.5"
             >
               Abrir WhatsApp
             </a>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-slate-900 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500">
          <p>&copy; {currentYear} Garcia Port Automação. Todos os direitos reservados.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-emerald-400 transition-colors">Política de Privacidade</a>
            <a href="#" className="hover:text-emerald-400 transition-colors">Termos de Uso</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;