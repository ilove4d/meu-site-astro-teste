export interface NavItem {
  label: string;
  href: string;
}

export const siteConfig = {
  name: 'Pimenta Digital (Teste)',
  tagline: 'Sites ultrarrápidos, SEO técnico e presença digital sem mensalidades de servidor.',
  description:
    'Template institucional e blog em Astro preparado para 100/100 no Google PageSpeed, Schema.org estruturado e deploy gratuito na rede global do Cloudflare Pages.',
  url: 'https://meu-site-astro-teste.pages.dev',
  locale: 'pt_BR',
  lang: 'pt-BR',
  businessType: 'ProfessionalService',
  contact: {
    email: 'contato@pimentadigital.teste',
    phone: '+55 (11) 99999-9999',
    whatsapp: 'https://wa.me/5511999999999?text=Ol%C3%A1%2C%20gostaria%20de%20saber%20mais%20sobre%20os%20servi%C3%A7os.',
    address: {
      street: 'Av. Paulista, 1000 — Conjunto 101',
      city: 'São Paulo',
      state: 'SP',
      postalCode: '01310-100',
      country: 'BR',
    },
  },
  social: {
    instagram: 'https://instagram.com/suamarca',
    linkedin: 'https://linkedin.com/company/suamarca',
    youtube: 'https://youtube.com/@suamarca',
  },
  nav: [
    { label: 'Início', href: '/' },
    { label: 'Sobre', href: '/sobre/' },
    { label: 'Serviços', href: '/servicos/' },
    { label: 'Blog', href: '/blog/' },
    { label: 'Contato', href: '/contato/' },
  ] satisfies NavItem[],
  cta: {
    label: 'Solicitar Diagnóstico',
    href: '/contato/',
  },
} as const;
