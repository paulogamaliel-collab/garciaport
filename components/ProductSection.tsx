import React from 'react';
import ProductCard from './ProductCard';
import { PRODUCTS } from '../constants';

const ProductSection: React.FC = () => {
  return (
    <section id="produtos" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              Vitrine de Motores
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl">
              Escolha a potência ideal para a sua necessidade. Do residencial ao industrial, temos a solução perfeita.
            </p>
          </div>
          <div className="hidden md:block">
            <a href="#contato" className="text-emerald-600 font-bold hover:text-emerald-700 flex items-center gap-1">
              Ver catálogo completo &rarr;
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {PRODUCTS.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
        
        <div className="md:hidden mt-8 text-center">
            <a href="#contato" className="text-emerald-600 font-bold hover:text-emerald-700 inline-flex items-center gap-1">
              Ver catálogo completo &rarr;
            </a>
        </div>
      </div>
    </section>
  );
};

export default ProductSection;