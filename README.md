# HITXTSU Platform (Next.js + Supabase)

Plataforma estilo guns.lol de nova geracao com:
- Next.js + TypeScript
- TailwindCSS
- Supabase Auth (email/senha + OAuth Discord/Google)
- Dashboard privada com editor visual em tempo real
- Framer Motion + GSAP + Three.js
- Pagina publica dinamica em `/u/[username]`
- Tracking de visualizacoes e tempo de sessao

## 1) Instalar

```bash
npm install
```

## 2) Variaveis de ambiente

Copie `.env.example` para `.env.local` e preencha:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`

## 3) Banco de dados

Execute o SQL em [supabase/schema.sql](./supabase/schema.sql).

## 4) OAuth

No Supabase Auth Providers:
- Ative Google
- Ative Discord
- Configure callback para `https://SEU_DOMINIO/dashboard` e `http://localhost:3000/dashboard`

## 5) Rodar

```bash
npm run dev
```

## Estrutura principal

- `app/(auth)/login` e `app/(auth)/register`: autenticacao
- `app/dashboard`: painel premium protegido por middleware
- `app/u/[username]`: pagina publica customizada
- `app/api/track-view`: analytics basico
- `components/dashboard`: editor + preview
- `components/profile`: render publico com efeitos

## Recursos implementados

- Login, registro, Google e Discord
- Sessao persistente com Supabase
- Middleware protegendo dashboard
- Editor com alteracoes em tempo real:
  - perfil
  - sociais
  - background (url/upload local para preview)
  - audio
  - efeitos visuais
- Salvar configuracoes no Supabase
- Contador/analytics basicos
- Visual cyberpunk premium com glassmorphism, glow e motion

## Observacao sobre uploads

No momento o upload em arquivo gera URL local para preview imediato.
Para persistencia em producao, conecte com Supabase Storage no fluxo de upload.
