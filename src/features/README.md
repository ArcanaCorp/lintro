# Organización por funcionalidades

Cada módulo dentro de `features/` contiene el código que cambia junto con una capacidad del producto:

- `auth/`: autenticación y perfil.
- `links/`: creación, consulta y utilidades de enlaces.
- `dashboard/`: navegación y composición del panel.

Convenciones por módulo:
- `components/`: interfaz específica de la funcionalidad.
- `hooks/`: estado y comportamiento reutilizable del módulo.
- `services/`: acceso a datos y casos de uso de aplicación.
- `utils/` o `config/`: funciones puras y configuración.

No crear carpetas vacías por anticipado. Añadirlas cuando exista código real.
