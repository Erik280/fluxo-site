# fluxo-site

Site oficial de apresentação e vendas da plataforma **SeuFluxo** (`https://seufluxo.com.br`), integrado ao ambiente operacional `https://app.seufluxo.com.br` e apresentando o **App Mobile SeuFluxo (Android & iOS)**.

## Stack Tecnológica

- **React 19 + TypeScript + Vite 7**
- **Tailwind CSS v4**
- **Lucide React** (100% ícones vetoriais SVG)
- Pronto para deploy estático na **Cloudflare Pages** (com domínio `seufluxo.com.br`) ou container **Docker + Nginx**

## Desenvolvimento Local

```bash
npm install
npm run dev
```

## Build de Produção

```bash
npm run build
```

Os arquivos estáticos otimizados são gerados em `dist/`.

## Configuração Comercial

URLs da plataforma, número de WhatsApp comercial, CNPJ e links institucionais ficam centralizados em `src/config/siteConfig.ts`.

---

**SeuFluxo Tecnologia** — CNPJ 55.715.562/0001-03
