# Componentes compartidos

Esta carpeta conserva los componentes globales y de composición que se reutilizan entre rutas.

- `ui/`: controles visuales agnósticos (botones, inputs, badges, tarjetas).
- `layout/`: estructuras de navegación y composición de página.
- `auth/`: infraestructura visual transversal de autenticación.

Los componentes que pertenecen a una sola capacidad deben migrarse gradualmente a `src/features/<feature>/components/`. Los imports antiguos se mantienen con adaptadores solo mientras exista código consumidor.
