---
title: 'Checklist de SEO técnico para sites estáticos em Astro'
description: 'Os elementos essenciais de HTML semântico, metatags, sitemap e Schema.org JSON-LD que já vêm configurados neste template.'
pubDate: '2026-12-02'
author: 'Equipe Editorial'
category: 'SEO Técnico'
tags:
  - 'SEO'
  - 'Schema.org'
  - 'PageSpeed'
  - 'Sitemap'
draft: false
---

Velocidade é um fator importante, mas sozinha não garante boas posições nos mecanismos de busca. Um projeto bem estruturado precisa comunicar com clareza quem é a empresa, o que cada página oferece e como os conteúdos se conectam.

Abaixo está o checklist técnico aplicado neste template para você validar antes de publicar seu domínio oficial.

## 1. Domínio canônico e Sitemap XML

- Defina o domínio definitivo em `astro.config.mjs` (propriedade `site`), em `src/config/site.ts` e em `public/robots.txt`.
- O pacote `@astrojs/sitemap` gera automaticamente `sitemap-index.xml` e `sitemap-0.xml` a cada build, garantindo que o Google descubra novas páginas e artigos sem intervenção manual.

## 2. Metatags únicas por página

Cada rota deve possuir `<title>` descritivo, `<meta name="description">` objetiva, tag `<link rel="canonical">` absoluta e marcações Open Graph (`og:title`, `og:description`, `og:url`) para compartilhamento limpo em redes sociais e WhatsApp.

## 3. Dados estruturados (Schema.org em JSON-LD)

Além do HTML visível, os buscadores leem blocos `application/ld+json` para identificar entidades:

- **Home e páginas institucionais:** `Organization` / `ProfessionalService` e `WebSite`.
- **Páginas internas:** `BreadcrumbList` refletindo a hierarquia real da navegação.
- **Serviços:** `Service` ligado ao provedor principal.
- **Artigos do blog:** `Article` com título, descrição, autor e datas de publicação.
- **Perguntas frequentes:** `FAQPage` com perguntas e respostas exatamente idênticas às exibidas na página.

## 4. Redirecionamentos ao migrar domínios existentes

Antes de trocar o DNS de um site antigo para o Cloudflare Pages, liste todas as URLs antigas que mudaram de caminho no arquivo `public/_redirects` com status `301` para preservar a autoridade acumulada.
