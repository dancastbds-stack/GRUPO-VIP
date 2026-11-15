import heroResidenceImg from '../assets/images/hero_residence_1794659715438.jpg';
import catPorcelanatosImg from '../assets/images/cat_porcelanatos_1794659715529.jpg';
import catRevestimentosImg from '../assets/images/cat_revestimentos_1794659716515.jpg';
import catTintasImg from '../assets/images/cat_tintas_1794659716634.jpg';
import catLoucasImg from '../assets/images/cat_loucas_1794659717330.jpg';
import catMetaisImg from '../assets/images/cat_metais_1794659717197.jpg';
import catCubasImg from '../assets/images/cat_cubas_1794659718163.jpg';
import catAcabamentosImg from '../assets/images/cat_acabamentos_1794659718157.jpg';

export const HERO_IMAGE = {
  src: heroResidenceImg,
  alt: 'Ambiente residencial moderno com porcelanato de grande formato, revestimento em pedra natural e iluminação arquitetônica sofisticada',
};

export interface BenefitItem {
  number: string;
  title: string;
  description: string;
}

export const BENEFITS: BenefitItem[] = [
  {
    number: '01',
    title: 'OFERTAS ESPECIAIS',
    description: 'Acompanhe condições diferenciadas em produtos selecionados.',
  },
  {
    number: '02',
    title: 'OPORTUNIDADES EXCLUSIVAS',
    description: 'Conheça campanhas e oportunidades divulgadas para os participantes.',
  },
  {
    number: '03',
    title: 'NOVIDADES E LANÇAMENTOS',
    description: 'Fique por dentro das novidades em produtos e acabamentos.',
  },
  {
    number: '04',
    title: 'INSPIRAÇÃO PARA SUA OBRA',
    description: 'Receba ideias e conheça produtos para transformar seus ambientes.',
  },
];

export interface StepItem {
  stepLabel: string;
  stepNumber: string;
  description: string;
}

export const HOW_IT_WORKS_STEPS: StepItem[] = [
  {
    stepLabel: 'PASSO 1',
    stepNumber: '01',
    description: 'Clique no botão e acesse o convite do grupo.',
  },
  {
    stepLabel: 'PASSO 2',
    stepNumber: '02',
    description: 'Entre gratuitamente no grupo Via Casa VIP.',
  },
  {
    stepLabel: 'PASSO 3',
    stepNumber: '03',
    description: 'Acompanhe as ofertas e aproveite as oportunidades.',
  },
];

export interface CategoryItem {
  id: string;
  title: string;
  subtitle: string;
  imageSrc: string;
  imageAlt: string;
}

export const PRODUCT_CATEGORIES: CategoryItem[] = [
  {
    id: 'pisos-e-porcelanatos',
    title: 'Pisos e porcelanatos',
    subtitle: 'Grandes formatos, polidos, acetinados e amadeirados',
    imageSrc: catPorcelanatosImg,
    imageAlt: 'Placas de porcelanato retificado e travertino expostas em showroom arquitetônico',
  },
  {
    id: 'revestimentos',
    title: 'Revestimentos',
    subtitle: 'Texturas 3D, pastilhas, pedras e paredes de destaque',
    imageSrc: catRevestimentosImg,
    imageAlt: 'Parede moderna com revestimento cerâmico em relevo e iluminação vertical indireta',
  },
  {
    id: 'tintas',
    title: 'Tintas',
    subtitle: 'Acabamentos internos, externos e paletas de cores atuais',
    imageSrc: catTintasImg,
    imageAlt: 'Painéis com acabamentos de tintas foscas e cartelas de cores arquitetônicas',
  },
  {
    id: 'loucas-sanitarias',
    title: 'Louças sanitárias',
    subtitle: 'Bacias, caixas acopladas e design funcional para banheiros',
    imageSrc: catLoucasImg,
    imageAlt: 'Banheiro contemporâneo com bacia sanitária branca e lavatório minimalista',
  },
  {
    id: 'metais-e-torneiras',
    title: 'Metais e torneiras',
    subtitle: 'Monocomandos, misturadores e acabamentos de alto padrão',
    imageSrc: catMetaisImg,
    imageAlt: 'Torneiras monocomando em dourado escovado e preto fosco sobre bancada de pedra',
  },
  {
    id: 'cubas-e-acessorios',
    title: 'Cubas e acessórios',
    subtitle: 'Cubas de apoio, embutir e complementos para bancadas',
    imageSrc: catCubasImg,
    imageAlt: 'Cuba esculpida sobre bancada em travertino com espelho iluminado e acessórios',
  },
  {
    id: 'acabamentos-em-geral',
    title: 'Acabamentos em geral',
    subtitle: 'Perfis, ferragens, argamassas e detalhes finais da obra',
    imageSrc: catAcabamentosImg,
    imageAlt: 'Conjunto de perfis de acabamento, maçaneta preta fosca, luminária de embutir e interruptor',
  },
];
