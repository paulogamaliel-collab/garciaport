import React from 'react';
import { Check, MessageCircle } from 'lucide-react';
import { Product } from '../types';
import { WHATSAPP_URL } from '../constants';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-lg border border-slate-100 hover:border-emerald-500/50 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 group flex flex-col h-full">
      {/* Image Container */}
      <div className="relative h-56 overflow-hidden bg-slate-100">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute top-4 right-4 bg-emerald-600 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-md">
          {product.category}
        </div>
      </div>

      {/* Content */}
      <div className="p-6 flex-grow flex flex-col">
        <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-emerald-600 transition-colors">
          {product.name}
        </h3>
        <p className="text-slate-600 text-sm mb-4 leading-relaxed">
          {product.description}
        </p>

        {/* Specs List */}
        <ul className="space-y-2 mb-6 flex-grow">
          {product.specs.map((spec, index) => (
            <li key={index} className="flex items-start text-sm text-slate-700">
              <Check className="h-4 w-4 text-emerald-500 mr-2 mt-0.5 flex-shrink-0" />
              {spec}
            </li>
          ))}
        </ul>

        <div className="pt-4 border-t border-slate-100 mt-auto">
          <a 
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full bg-slate-900 hover:bg-emerald-600 text-white font-bold py-3 px-4 rounded-xl flex items-center justify-center gap-2 transition-colors duration-300"
          >
            <MessageCircle className="w-5 h-5" />
            Comprar via WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;