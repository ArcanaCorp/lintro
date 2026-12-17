# Lintro

Lintro permite crear enlaces de WhatsApp y páginas digitales para que los negocios compartan su marca desde un solo enlace.

## Stack

- Next.js App Router
- JavaScript (JS/JSX), sin TypeScript
- Supabase Auth y Database
- CSS global semántico; CSS Modules solo para composiciones realmente específicas

## Desarrollo local

```bash
npm install
npm run dev
```

Crea `.env.local` con:

```env
NEXT_PUBLIC_SUPABASE_URL=https://TU_PROYECTO.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=TU_CLAVE_PUBLICA
```

Por compatibilidad, el cliente también acepta temporalmente `NEXT_PUBLIC_SUPABASE_KEY`. Usa la clave publicable/anon en el navegador; nunca expongas una service-role key en variables `NEXT_PUBLIC_*`.

## Arquitectura pragmática

```text
src/
├── app/                  # Rutas, layouts y handlers HTTP de Next.js
├── components/           # UI y composición compartida
├── features/             # Módulos organizados por capacidad de producto
│   ├── auth/
│   ├── dashboard/
│   └── links/
├── context/              # Estado global realmente transversal
├── libs/                 # Integraciones externas (Supabase)
├── providers/            # Proveedores React globales
└── styles/               # Tokens, base, utilidades y estilos compartidos
```

### Reglas de dependencia

1. `app/` conecta rutas con módulos; no debe acumular reglas de negocio.
2. Una funcionalidad mantiene sus servicios, hooks, utilidades y componentes en su propio módulo.
3. `components/` contiene solo elementos reutilizables entre funcionalidades.
4. `libs/` encapsula SDKs externos; el resto de la aplicación no crea clientes Supabase directamente.
5. Evitar capas ceremoniales: no crear Domain/Application/Infrastructure/Presentation para cada archivo si no aportan una frontera real.
6. Los archivos antiguos de `services/`, `hooks/` y `helpers/` son adaptadores temporales para no romper imports. El código nuevo debe importar desde `features/`.

## Calidad

```bash
npm run lint
npm test
npm run build
```

El workflow de GitHub Actions ejecuta lint, pruebas y build en cada pull request y push a `main`.

## Seguridad y datos

La protección de rutas en cliente mejora la experiencia, pero no reemplaza autorización en servidor ni políticas RLS. Las RPC públicas y sus permisos deben revisarse contra el esquema real de Supabase antes de declarar segura la aplicación. No se deben añadir políticas SQL especulativas sin conocer tablas, roles y reglas de negocio.
