# Meu Site em Astro — Template Institucional + Blog (Custo Zero de Hospedagem)

Projeto estruturado na arquitetura **Astro + GitHub + Cloudflare Pages**, inspirado no fluxo apresentado por Bruno Medeiros no vídeo *"MIGREI 167 SITES PARA IA E NÃO PAGO MAIS HOSPEDAGEM"*:

- **Astro (estático puro):** compila todas as páginas em HTML e CSS enxutos, sem banco de dados em produção, visando **100/100 no Google PageSpeed**.
- **SEO Técnico & Schema.org nativos:** tags canônicas, Open Graph, `@astrojs/sitemap`, `robots.txt` e JSON-LD (`Organization`/`ProfessionalService`, `WebSite`, `BreadcrumbList`, `Service`, `Article` e `FAQPage`).
- **GitHub + Cloudflare Pages:** versionamento gratuito no GitHub e deploy automático na rede global da Cloudflare (300+ cidades), com `_headers` de segurança/cache e `_redirects` para migrações 301.

---

## Estrutura do Projeto

```text
meu-site-astro/
├── public/
│   ├── _headers        # Cabeçalhos de segurança e cache imutável no Cloudflare Pages
│   ├── _redirects      # Modelo de redirecionamentos 301 para migrações de SEO
│   ├── favicon.svg     # Ícone do site
│   └── robots.txt      # Regras de rastreamento + link para sitemap-index.xml
├── src/
│   ├── components/
│   │   ├── FAQ.astro
│   │   ├── Footer.astro
│   │   ├── Header.astro
│   │   ├── SchemaOrg.astro
│   │   └── SEO.astro
│   ├── config/
│   │   └── site.ts     # Dados centrais da empresa, navegação, contatos e redes
│   ├── content/
│   │   ├── blog/       # Artigos em Markdown
│   │   └── services/   # Páginas de serviços em Markdown
│   ├── layouts/
│   │   └── BaseLayout.astro
│   ├── pages/          # Rotas estáticas (Início, Sobre, Serviços, Blog, Contato, 404)
│   ├── styles/
│   │   └── global.css  # CSS puro e leve com variáveis de cores
│   └── content.config.ts
├── astro.config.mjs
└── package.json
```

---

## Como Personalizar

1. **Dados da marca e contatos:** edite `src/config/site.ts`.
2. **Domínio oficial:** atualize a propriedade `site` em `astro.config.mjs`, `url` em `src/config/site.ts` e a URL do sitemap em `public/robots.txt`.
3. **Cores do tema:** ajuste as variáveis `--color-primary`, `--color-accent`, etc. no topo de `src/styles/global.css`.
4. **Serviços:** adicione ou edite arquivos `.md` em `src/content/services/`.
5. **Artigos do blog:** adicione ou edite arquivos `.md` em `src/content/blog/`.
6. **Formulário de contato:** em `src/pages/contato.astro`, aponte o atributo `action` do `<form>` para um serviço gratuito como Formspree ou Web3Forms (ou uma Cloudflare Pages Function).

---

## Comandos Locais

```powershell
# Instalar dependências
npm install

# Rodar servidor de desenvolvimento local
npm run dev

# Gerar build estático de produção (pasta dist/)
npm run build

# Visualizar localmente o build gerado em dist/
npm run preview
```

---

## Como Publicar de Graça no GitHub + Cloudflare Pages

### 1. Subir o código para o GitHub

Crie um repositório vazio no GitHub (ex.: `meu-site-astro`) e execute na pasta do projeto:

```powershell
git add .
git commit -m "Estrutura inicial do site em Astro"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/meu-site-astro.git
git push -u origin main
```

### 2. Conectar no Cloudflare Pages

1. Acesse o painel da Cloudflare (`dash.cloudflare.com`) → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
2. Selecione o repositório `meu-site-astro`.
3. Configure o build:
   - **Framework preset:** `Astro`
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
4. Clique em **Save and Deploy**. Em menos de 60 segundos o site estará no ar.

A partir daí, qualquer alteração enviada com `git push` dispara um novo deploy automático na rede global da Cloudflare.

---

## Migrando um site antigo sem perder SEO

Antes de apontar o domínio para o Cloudflare Pages, mapeie no arquivo `public/_redirects` todas as URLs antigas que mudaram de endereço usando status `301`, por exemplo:

```text
/pagina-antiga/   /nova-pagina/   301
```
