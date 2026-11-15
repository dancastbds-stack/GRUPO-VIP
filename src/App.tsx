import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Award,
  BellRing,
  Building2,
  Compass,
  ExternalLink,
  Instagram,
  MapPin,
  Menu,
  Percent,
  Phone,
  X,
} from 'lucide-react';
import { ResilientImage } from './components/ResilientImage';
import { ViaCasaLogo } from './components/ViaCasaLogo';
import { VipJoinButton } from './components/VipJoinButton';
import { WhatsAppIcon } from './components/WhatsAppIcon';
import { BRAND_INFO, WHATSAPP_GROUP_LINK } from './config/vipConfig';
import {
  BENEFITS,
  HERO_IMAGE,
  HOW_IT_WORKS_STEPS,
  PRODUCT_CATEGORIES,
} from './data/landingContent';
import { initTracking, trackVipJoinClick } from './lib/tracking';

const BENEFIT_ICONS = [Percent, Award, BellRing, Compass] as const;

const NAV_LINKS = [
  { href: '#beneficios', label: 'Benefícios' },
  { href: '#como-funciona', label: 'Como funciona' },
  { href: '#categorias', label: 'Categorias' },
  { href: '#onde-estamos', label: 'Onde estamos' },
] as const;

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    initTracking();
  }, []);

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 flex justify-center">
      {/* Smartphone Container (430px max width — edge-to-edge on phones, framed on desktop) */}
      <div className="w-full max-w-[430px] min-h-screen flex flex-col bg-white sm:border-x sm:border-slate-200 sm:shadow-xl pb-20 relative">
        {/* SEÇÃO 1 – CABEÇALHO */}
        <header className="relative bg-white border-b border-slate-200/90">
          <div className="px-4 h-16 flex items-center justify-between gap-3">
            <a
              href="#topo"
              className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#005478] rounded-md"
              aria-label="Via Casa VIP – O Centro da Construção"
            >
              <ViaCasaLogo variant="light" showDescriptor />
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
              className="inline-flex items-center justify-center w-11 h-11 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#005478] shrink-0"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>

          {mobileMenuOpen && (
            <nav
              id="mobile-nav-drawer"
              aria-label="Menu de navegação"
              className="border-t border-slate-200 bg-white px-4 py-4 space-y-1.5"
            >
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-[#005478] transition-colors"
                >
                  <span>{link.label}</span>
                  <ArrowRight className="w-4 h-4 text-slate-400" aria-hidden="true" />
                </a>
              ))}
              <div className="pt-2.5 border-t border-slate-100">
                <VipJoinButton
                  label="QUERO ENTRAR NO GRUPO VIP"
                  trackingSource="header_cta"
                  variant="whatsapp"
                  fullWidth
                />
              </div>
            </nav>
          )}
        </header>

        <main id="topo" className="flex-1">
          {/* SEÇÃO 2 – BANNER PRINCIPAL (HERO) */}
          <section className="bg-gradient-to-b from-slate-50/90 to-white border-b border-slate-200/70 px-4 pt-7 pb-9">
            <p className="text-xs font-semibold text-[#005478] tracking-wide mb-3">
              {BRAND_INFO.cityState} <span aria-hidden="true" className="mx-1 text-slate-400">·</span>{' '}
              Grupo Oficial no WhatsApp
            </p>

            <h1 className="font-display text-[1.85rem] font-extrabold leading-[1.1] tracking-tight text-[#002638] [text-wrap:balance]">
              SUA OBRA MERECE AS MELHORES OPORTUNIDADES!
            </h1>

            <p className="mt-3.5 text-[15px] text-slate-600 leading-relaxed">
              Entre para o Via Casa VIP e receba ofertas especiais, oportunidades exclusivas e
              novidades em produtos para construir, reformar e transformar seus ambientes.
            </p>

            <div className="mt-5 rounded-xl overflow-hidden border border-slate-200 bg-slate-100 shadow-sm aspect-[16/10]">
              <ResilientImage
                src={HERO_IMAGE.src}
                alt={HERO_IMAGE.alt}
                title="Via Casa VIP"
                priority
                className="w-full h-full object-cover"
              />
            </div>

            <div className="mt-6">
              <VipJoinButton
                label="QUERO ENTRAR NO GRUPO VIP"
                trackingSource="hero_primary_cta"
                variant="whatsapp"
                fullWidth
                className="text-[15px] py-4"
              />
            </div>

            <p className="mt-3 text-center text-xs text-slate-500">
              Acesso gratuito <span aria-hidden="true" className="mx-1">·</span> Sem cadastro{' '}
              <span aria-hidden="true" className="mx-1">·</span> Direto no WhatsApp
            </p>
          </section>

          {/* SEÇÃO 3 – BENEFÍCIOS DO GRUPO VIP */}
          <section id="beneficios" className="px-4 py-10 bg-white">
            <div className="mb-6">
              <div className="w-10 h-1 bg-[#F07D00] mb-3" aria-hidden="true" />
              <h2 className="font-display text-2xl font-extrabold tracking-tight text-[#002638] [text-wrap:balance]">
                POR QUE PARTICIPAR DO VIA CASA VIP?
              </h2>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                Um canal direto para quem está construindo ou reformando acompanhar as melhores
                oportunidades da Via Casa em primeira mão.
              </p>
            </div>

            <div className="space-y-3.5">
              {BENEFITS.map((benefit, idx) => {
                const Icon = BENEFIT_ICONS[idx];
                return (
                  <article
                    key={benefit.number}
                    className="bg-white border border-slate-200 rounded-xl p-5 flex items-start gap-4"
                  >
                    <div className="w-10 h-10 rounded-lg bg-slate-50 border border-slate-200/80 flex items-center justify-center text-[#005478] shrink-0">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-display text-xs font-bold tabular-nums text-[#F07D00]">
                          {benefit.number}
                        </span>
                        <h3 className="font-display text-sm font-bold tracking-tight text-[#002638]">
                          {benefit.title}
                        </h3>
                      </div>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        {benefit.description}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>

          {/* SEÇÃO 4 – COMO FUNCIONA? */}
          <section
            id="como-funciona"
            className="px-4 py-10 bg-slate-50 border-y border-slate-200/80"
          >
            <div className="mb-6">
              <div className="w-10 h-1 bg-[#005478] mb-3" aria-hidden="true" />
              <h2 className="font-display text-2xl font-extrabold tracking-tight text-[#002638] [text-wrap:balance]">
                PARTICIPAR É MUITO FÁCIL!
              </h2>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                Em menos de um minuto você acessa o grupo oficial sem preencher nenhum formulário.
              </p>
            </div>

            <div className="space-y-3.5">
              {HOW_IT_WORKS_STEPS.map((item) => (
                <div
                  key={item.stepNumber}
                  className="bg-white border border-slate-200 rounded-xl p-5"
                >
                  <div className="flex items-center justify-between pb-2.5 mb-2.5 border-b border-slate-100">
                    <span className="font-display text-xs font-extrabold tracking-wider text-[#005478]">
                      {item.stepLabel}
                    </span>
                    <span className="font-display text-lg font-extrabold tabular-nums text-[#F07D00]">
                      {item.stepNumber}
                    </span>
                  </div>
                  <p className="text-[15px] font-medium text-[#002638] leading-snug">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-6">
              <VipJoinButton
                label="ENTRAR NO VIA CASA VIP"
                trackingSource="middle_how_it_works_cta"
                variant="whatsapp"
                fullWidth
                className="py-4"
              />
            </div>
          </section>

          {/* SEÇÃO 5 – CATEGORIAS DE PRODUTOS */}
          <section id="categorias" className="px-4 py-10 bg-white">
            <div className="mb-6">
              <div className="w-10 h-1 bg-[#F07D00] mb-3" aria-hidden="true" />
              <h2 className="font-display text-2xl font-extrabold tracking-tight text-[#002638] [text-wrap:balance]">
                TUDO PARA DEIXAR SUA OBRA AINDA MAIS COMPLETA
              </h2>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                Conheça as principais linhas de acabamentos que você acompanha com condições
                especiais dentro do Via Casa VIP.
              </p>
            </div>

            <div className="space-y-4">
              {PRODUCT_CATEGORIES.map((category) => (
                <article
                  key={category.id}
                  className="bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden bg-slate-100 border-b border-slate-100">
                    <ResilientImage
                      src={category.imageSrc}
                      alt={category.imageAlt}
                      title={category.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="font-display text-base font-bold tracking-tight text-[#002638]">
                      {category.title}
                    </h3>
                    <p className="mt-1 text-sm text-slate-600 leading-relaxed">
                      {category.subtitle}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* SEÇÃO INSTITUCIONAL – SOBRE A VIA CASA E ENDEREÇO EM NOVA SERRANA */}
          <section
            id="onde-estamos"
            className="px-4 py-10 bg-slate-50 border-t border-slate-200/80 space-y-6"
          >
            <div>
              <div className="w-10 h-1 bg-[#F07D00] mb-3" aria-hidden="true" />
              <h2 className="font-display text-xl font-extrabold tracking-tight text-[#002638] [text-wrap:balance]">
                VIA CASA — O CENTRO DA CONSTRUÇÃO EM NOVA SERRANA
              </h2>
              <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                {BRAND_INFO.aboutSummary}
              </p>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <span className="font-display text-sm font-bold text-[#002638]">
                  Unidade Nova Serrana – MG
                </span>
                <Building2 className="w-4 h-4 text-[#F07D00]" aria-hidden="true" />
              </div>

              <div className="space-y-3.5 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#005478] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-[#002638]">
                      {BRAND_INFO.streetAddress}
                    </p>
                    <p className="text-slate-600">
                      Bairro {BRAND_INFO.neighborhood} · {BRAND_INFO.cityState}
                    </p>
                    <p className="text-slate-500 text-xs mt-0.5 tabular-nums">
                      CEP {BRAND_INFO.cep}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-[#005478] shrink-0" aria-hidden="true" />
                  <a
                    href={BRAND_INFO.phoneHref}
                    className="font-medium text-slate-700 hover:text-[#005478] transition-colors tabular-nums"
                  >
                    {BRAND_INFO.phone}
                  </a>
                </div>

                <div className="flex items-center gap-3">
                  <Instagram className="w-4 h-4 text-[#005478] shrink-0" aria-hidden="true" />
                  <a
                    href={BRAND_INFO.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-slate-700 hover:text-[#005478] transition-colors"
                  >
                    {BRAND_INFO.instagramHandle}
                  </a>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100">
                <a
                  href={BRAND_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-display text-sm font-bold text-[#005478] hover:text-[#F07D00] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#005478] rounded"
                >
                  <span>Ver localização no Google Maps</span>
                  <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </div>
          </section>

          {/* SEÇÃO 6 – CHAMADA FINAL */}
          <section className="bg-gradient-to-br from-[#005478] via-[#003B55] to-[#002638] text-white px-4 py-12 text-center">
            <div className="w-12 h-1 bg-[#F07D00] mx-auto mb-4" aria-hidden="true" />

            <h2 className="font-display text-2xl font-extrabold tracking-tight text-white [text-wrap:balance]">
              FAÇA PARTE DO VIA CASA VIP!
            </h2>

            <p className="mt-3.5 text-sm text-slate-100/90 leading-relaxed">
              Não perca as próximas oportunidades. Entre agora no nosso grupo e acompanhe ofertas
              especiais para sua construção ou reforma.
            </p>

            <div className="mt-6">
              <VipJoinButton
                label="QUERO PARTICIPAR DO GRUPO VIP"
                trackingSource="final_cta"
                variant="orange"
                fullWidth
                className="py-4 text-[15px]"
              />
            </div>

            <p className="mt-4 text-xs text-slate-200/80">
              {BRAND_INFO.storeName} · {BRAND_INFO.cityState}
            </p>
          </section>
        </main>

        {/* SEÇÃO 7 – RODAPÉ */}
        <footer className="bg-[#002638] text-slate-300 border-t border-white/10 px-4 py-8 space-y-5">
          <div className="space-y-2.5">
            <ViaCasaLogo variant="dark" showDescriptor />
            <p className="text-xs text-slate-300">
              {BRAND_INFO.storeName} · {BRAND_INFO.legalName}
            </p>
          </div>

          <div className="space-y-2.5 text-xs">
            <a
              href={BRAND_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-2 text-slate-200 hover:text-[#F07D00] transition-colors"
            >
              <MapPin className="w-4 h-4 text-[#F07D00] shrink-0 mt-0.5" aria-hidden="true" />
              <span>
                {BRAND_INFO.streetAddress}, {BRAND_INFO.neighborhood} · {BRAND_INFO.cityState}
              </span>
            </a>

            <div className="flex flex-wrap items-center gap-5">
              <a
                href={BRAND_INFO.phoneHref}
                className="inline-flex items-center gap-1.5 text-slate-200 hover:text-[#F07D00] transition-colors tabular-nums"
              >
                <Phone className="w-3.5 h-3.5 text-[#F07D00] shrink-0" aria-hidden="true" />
                <span>{BRAND_INFO.phone}</span>
              </a>

              <a
                href={BRAND_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-slate-200 hover:text-[#F07D00] transition-colors"
              >
                <Instagram className="w-3.5 h-3.5 text-[#F07D00] shrink-0" aria-hidden="true" />
                <span>Instagram: {BRAND_INFO.instagramHandle}</span>
              </a>
            </div>
          </div>

          <div className="pt-4 border-t border-white/10 text-[11px] text-slate-400 flex items-center justify-between gap-2">
            <span>Projeto: Via Casa VIP</span>
            <span>CEP {BRAND_INFO.cep}</span>
          </div>
        </footer>

        {/* BOTÃO FLUTUANTE DE WHATSAPP (POSICIONADO NA COLUNA MOBILE) */}
        <div className="fixed bottom-20 left-1/2 -translate-x-1/2 w-full max-w-[430px] pointer-events-none z-40 flex justify-end px-4">
          <a
            href={WHATSAPP_GROUP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackVipJoinClick('mobile_floating_whatsapp')}
            aria-label="Entrar no grupo Via Casa VIP pelo WhatsApp"
            className="pointer-events-auto w-12 h-12 rounded-full bg-[#15803D] hover:bg-[#166534] text-white shadow-lg flex items-center justify-center transition-transform duration-150 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#15803D]"
          >
            <WhatsAppIcon className="w-6 h-6" />
          </a>
        </div>

        {/* BOTÃO FIXO INFERIOR NO FORMATO CELULAR */}
        <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] z-40 bg-white/95 backdrop-blur-sm border-t border-slate-200 px-4 py-2.5 shadow-[0_-4px_16px_rgba(0,38,56,0.08)]">
          <VipJoinButton
            label="ENTRAR NO GRUPO VIP"
            trackingSource="mobile_sticky_cta"
            variant="whatsapp"
            fullWidth
            className="min-h-[44px] py-2.5 text-sm"
          />
        </div>
      </div>
    </div>
  );
}
