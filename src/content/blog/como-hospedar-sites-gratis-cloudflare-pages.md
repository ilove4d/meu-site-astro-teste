---
title: 'Como hospedar sites de graça no Cloudflare Pages com Astro e GitHub'
description: 'Entenda a arquitetura moderna usada para colocar sites estáticos no ar em mais de 300 cidades sem pagar mensalidade de servidor.'
pubDate: '2026-11-30'
author: 'Equipe Editorial'
category: 'Infraestrutura & Deploy'
tags:
  - 'Astro'
  - 'Cloudflare Pages'
  - 'GitHub'
  - 'Hospedagem Grátis'
draft: false
---

Manter um site institucional, portfólio ou portal de conteúdo não exige mais alugar um servidor VPS, configurar painel cPanel ou pagar mensalidades recorrentes para rodar um banco de dados que raramente muda.

A combinação **Astro + GitHub + Cloudflare Pages** resolve esse problema com uma arquitetura simples, segura e extremamente rápida.

## Como funciona o fluxo completo

1. **Astro gera o site estático:** durante o comando `npm run build`, o Astro transforma componentes e arquivos Markdown em HTML, CSS e ativos otimizados dentro da pasta `dist/`.
2. **GitHub armazena e versiona o código:** todo o projeto fica guardado em um repositório gratuito no GitHub, com histórico completo de alterações.
3. **Cloudflare Pages faz o build e distribui na Edge:** ao conectar o repositório ao Cloudflare Pages, cada `git push` dispara um novo deploy automático em menos de um minuto, replicando o site na rede global da Cloudflare.

## Por que a performance sobe imediatamente

Quando um visitante acessa uma página tradicional em WordPress sem cache agressivo, o servidor precisa executar PHP, consultar o banco de dados e montar o HTML na hora. Em um site estático na Edge:

- O HTML já está pronto e salvo próximo ao usuário;
- O tempo até o primeiro byte (TTFB) cai para dezenas de milissegundos;
- Não há JavaScript desnecessário bloqueando a renderização inicial.

## Próximos passos

Se você acabou de clonar este template, personalize os dados da sua empresa em `src/config/site.ts`, envie o projeto para um repositório no GitHub e conecte-o no painel da Cloudflare em **Workers & Pages → Create → Pages → Connect to Git**.
