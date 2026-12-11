# Lintro

Lintro permite crear una landing o catálogo digital con contacto directo por WhatsApp.

## Stack
- Next.js App Router
- JavaScript (JS/JSX)
- Supabase Auth, Database y Storage
- CSS global semántico; CSS Modules solo para composiciones visuales específicas.

## Desarrollo
```bash
npm install
npm run dev
```

Configura `.env.local` con `NEXT_PUBLIC_SUPABASE_URL` y `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` (o una clave pública compatible).

## Arquitectura
- `app/`: rutas y layouts.
- `styles/`: tokens, base y utilidades CSS globales.
- `components/`: UI universal.
- `features/`: vistas, servicios y hooks agrupados por funcionalidad.
- `lib/supabase/`: clientes de navegador y servidor.
- `hooks/` y `utils/`: utilidades transversales.
