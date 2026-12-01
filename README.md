# DenilsonTrail — Hub Oficial & Mídia Kit

Landing page oficial e central de parcerias do **@denilsontrail**, construída em **Vite + React + TypeScript + Tailwind CSS** para deploy gratuito na **Vercel**.

## Rotas
- `/` — Hub principal (link único da bio do Instagram, TikTok e YouTube)
- `/midiakit` — Central comercial para marcas, parceiros locais e fabricantes (com download dos 3 PDFs)

## Como atualizar links, vídeo ou números em 10 segundos
Edite apenas o arquivo `src/data/profile.ts`. Todas as métricas, links, vídeo em destaque do YouTube e galeria ficam centralizados lá.

## Rodar localmente
```bash
npm install
npm run dev
```

## Publicar no GitHub + Vercel (gratuito)
1. Crie um repositório no GitHub chamado **`denilsontrail`**.
2. Na pasta do projeto:
   ```bash
   git init
   git add .
   git commit -m "feat: hub oficial e midiakit DenilsonTrail"
   git branch -M main
   git remote add origin https://github.com/SEU_USUARIO/denilsontrail.git
   git push -u origin main
   ```
3. Na [Vercel](https://vercel.com), clique em **Add New → Project**, importe o repositório **`denilsontrail`** e clique em **Deploy** (framework **Vite** detectado automaticamente).
4. URL final gratuita: `https://denilsontrail.vercel.app` (e `https://denilsontrail.vercel.app/midiakit`).
