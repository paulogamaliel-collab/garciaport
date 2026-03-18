import { ShieldCheck, Zap, Wrench, Clock, Lock, Settings, Wallet } from "lucide-react";
import { Product, Feature, NavLink, Testimonial } from "./types";

export const COMPANY_PHONE = "5511993468712";
export const COMPANY_EMAIL = "contato@garciaport.com.br";
export const COMPANY_ADDRESS = "Av. da Automação, 1000 - São Paulo, SP";
export const WHATSAPP_URL = "https://api.whatsapp.com/send/?phone=5511993468712&text=Ol%C3%A1%21+Vim+atrav%C3%A9s+do+seu+site%2C+poderia+me+falar+mais+sobre+seus+motores%3F&type=phone_number&app_absent=0";

export const NAV_LINKS: NavLink[] = [
  { label: "Início", href: "#home" },
];

export const PRODUCTS: Product[] = [
  {
    id: "p1",
    name: "Motor Rossi New Bv Atto",
    category: "Residencial",
    description: "Compacto e eficiente, a solução ideal para portões residenciais leves.",
    price: "R$ 489,00",
    specs: ["Até 350kg", "8 segundos abertura", "1/4 Hp Potência"],
    image: "https://www.rossiportoes.com.br/upload/produto/a3251838-084c-443d-9bef-09db921026b3/logotipo-produto-a3251838-084c-443d-9bef-09db921026b3.png" 
  },
  {
    id: "p2",
    name: "Motor Ppa Bv Potenza",
    category: "Residencial",
    description: "Alta velocidade com tecnologia JetFlex para quem não pode esperar.",
    price: "R$ 789,00",
    specs: ["Até 400kg", "8 ou 4s abertura", "1/3 Hp potência"],
    image: "https://images.tcdn.com.br/img/img_prod/701943/motor_de_portao_basculante_ppa_rapido_bv_potenza_jetflex_1_3hp_4_segundos_85878_1_5c5b08192a53e5768967ca441eb9cb88_20250717100412.jpg"
  },
  {
    id: "p3",
    name: "Motor Ppa Bv Levante",
    category: "Residencial",
    description: "O melhor custo-benefício da categoria com a confiabilidade PPA.",
    price: "R$ 550,00",
    specs: ["Até 350kg", "8 ou 4s abertura", "1/4 Hp potência"],
    image: "https://media.ppa.com.br/images/full/BV-Levante_1681395516430.webp"
  },
  {
    id: "p4",
    name: "Motor Ppa Penta",
    category: "Condomínio",
    description: "Força bruta para portões pesados e maior fluxo de abertura.",
    price: "R$ 1.100,00",
    specs: ["Até 450kg", "10 ou 4s abertura", "1/2hp potência"],
    image: "https://images.tcdn.com.br/img/img_prod/701943/kit_motor_para_portao_basculante_ppa_penta_400_mono_85616_2_60cae46d9a7a9fbd38af591b29ae01f6_20250717100424.jpg"
  }
];

export const FEATURES: Feature[] = [
  {
    id: "f1",
    title: "Pagamento após Execução",
    description: "Segurança total para você: realizamos a instalação completa e você só paga quando o serviço estiver finalizado e aprovado.",
    icon: Wallet
  },
  {
    id: "f2",
    title: "Destravamento Manual",
    description: "Mecanismo fácil e seguro para operar o portão manualmente em caso de falta de energia.",
    icon: Wrench
  },
  {
    id: "f3",
    title: "Garantia de 1 Ano",
    description: "Tranquilidade garantida com cobertura de 12 meses contra defeitos de fabricação e problemas de instalação.",
    icon: ShieldCheck
  },
  {
    id: "f4",
    title: "Instalação Especializada",
    description: "Técnicos certificados para garantir a máxima performance do seu equipamento.",
    icon: Settings
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    name: "Carlos Mendes",
    role: "Síndico Condomínio Jardins",
    content: "Instalamos o Motor Condomínio Max e acabaram os problemas de manutenção. O portão abre muito rápido, o que aumentou a segurança dos moradores.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&h=200&auto=format&fit=crop",
    rating: 5
  },
  {
    id: "t2",
    name: "Fernanda Oliveira",
    role: "Residência Privada",
    content: "O Motor Turbo Flash é impressionante. Chego em casa à noite e não preciso ficar esperando na rua. A equipe da Garcia Port foi super atenciosa.",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&h=200&auto=format&fit=crop",
    rating: 5
  },
  {
    id: "t3",
    name: "Eng. Roberto Santos",
    role: "Gerente Industrial",
    content: "Precisávamos de força bruta para o galpão logístico. O modelo Titan suportou nosso portão de 1.5 toneladas sem esforço. Recomendo.",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=200&h=200&auto=format&fit=crop",
    rating: 5
  }
];