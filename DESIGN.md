---
name: "Lintro.link"
description: "Sistema de diseño minimalista, tecnológico y de alto contraste para el generador de enlaces de WhatsApp Lintro.link."
---

## Overview

Lintro.link es una herramienta SaaS minimalista enfocada en la velocidad y la simplicidad: permite a cualquier persona o negocio crear un enlace personalizado de WhatsApp en segundos y sin registro previo. La estética combina un fondo claro y respirable (`#f9f9f9`) con un verde brillante de alta energía (`#06f988`) reservado para las acciones principales, y un verde bosque profundo (`#00351e`) para jerarquía tipográfica, bordes sutiles y contraste accesible.

El diseño prioriza el formulario principal como protagonista absoluto, evitando ruido visual, tarjetas recargadas o gradientes innecesarios. Cada elemento comunica claridad, inmediatez y confianza técnica.

## Colors

La paleta respeta exactamente los tokens de marca de Lintro.link, asegurando contraste WCAG AA en todos los textos y superficies.

- **Primary (`#06f988`):** Verde eléctrico exclusivo para los botones de acción principal y estados destacados, siempre emparejado con texto en verde oscuro (`#00351e`).
- **Accent (`#00351e`):** Verde oscuro para titulares clave, enlaces destacados, bordes de enfoque y superficies de alto contraste.
- **Superficies claras:** Fondo general en `#f9f9f9` (`bg`) y tarjetas o formularios en `#ffffff` (`surface`), con texto principal en `#181818` (`dark`).
- **Estados semánticos:** Verde `#00dd30` (`success`), rojo `#db0000` (`error`), amarillo `#dada03` (`warning`) y azul `#0055ff` (`info`), usados únicamente para retroalimentación de estado.

```yaml
colors:
  primary: "#06f988"
  on-primary: "#00351e"
  primary-container: "#C3FFCE"
  on-primary-container: "#00351e"
  accent: "#00351e"
  on-accent: "#ffffff"
  dark: "#181818"
  black: "#000000"
  negative: "#121212"
  white: "#ffffff"
  bg: "#f9f9f9"
  on-bg: "#181818"
  surface: "#ffffff"
  on-surface: "#181818"
  surface-subtle: "#f3f0ef"
  on-surface-subtle: "#181818"
  on-surface-muted: "#5f5e5e"
  gray: "#888888"
  outline: "#888888"
  outline-subtle: "#e5e2e1"
  error: "#db0000"
  on-error: "#ffffff"
  warning: "#dada03"
  on-warning: "#181818"
  success: "#00dd30"
  on-success: "#00351e"
  info: "#0055ff"
  on-info: "#ffffff"
```

## Typography

Se utiliza **Montserrat** como familia tipográfica principal para titulares, cuerpo de texto y formularios, asegurando jerarquía clara y estética SaaS moderna, junto con **Source Code Pro** para URLs cortas y códigos técnicos.

La escala tipográfica respeta los tamaños base definidos (`12px`, `14px`, `16px`, `18px`, `20px`, `24px`, `36px`, `48px`), incorporando variantes `-mobile` para los niveles superiores a `32px`.

```yaml
typography:
  display-lg:
    fontFamily: "Montserrat"
    fontSize: 48px
    fontWeight: 700
    lineHeight: 54px
    letterSpacing: -0.75px
  display-lg-mobile:
    fontFamily: "Montserrat"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 38px
    letterSpacing: -0.5px
  headline-lg:
    fontFamily: "Montserrat"
    fontSize: 36px
    fontWeight: 700
    lineHeight: 44px
    letterSpacing: -0.5px
  headline-lg-mobile:
    fontFamily: "Montserrat"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Montserrat"
    fontSize: 24px
    fontWeight: 700
    lineHeight: 32px
    letterSpacing: -0.2px
  title-lg:
    fontFamily: "Montserrat"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 28px
  body-lg:
    fontFamily: "Montserrat"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 28px
  body-md:
    fontFamily: "Montserrat"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
  label-lg:
    fontFamily: "Montserrat"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 20px
  body-sm:
    fontFamily: "Montserrat"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
  label-sm:
    fontFamily: "Montserrat"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 18px
  caption-xs:
    fontFamily: "Montserrat"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
  mono-md:
    fontFamily: "Source Code Pro"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
```

## Layout & Spacing

El sitio emplea una retícula fluida centrada con ancho máximo de `1200px` en escritorio, adaptándose a una columna limpia en móvil (`390px`) y tableta (`768px`). La cabecera mantiene una altura fija de `80px`. El espaciado sigue exactamente la escala definida para garantizar ritmo visual y respiración generosa alrededor del formulario principal.

```yaml
spacing:
  xxs: 2px
  xs: 4px
  sm: 8px
  md: 12px
  lg: 16px
  xl: 20px
  2xl: 24px
  3xl: 32px
  section-sm: 48px
  section-lg: 80px
```

## Elevation & Depth

La profundidad es mínima y funcional. Se prioriza el espacio en blanco y la separación tonal entre el fondo (`#f9f9f9`) y los contenedores principales (`#ffffff`) sobre el uso de bordes pesados. Las tarjetas clave (como el formulario generador del hero) utilizan sombras muy sutiles (`0 4px 8px #0000001f`) y un borde fino de `1px` únicamente cuando aporta claridad estructural.

## Shapes

Las esquinas redondeadas suavizan el carácter técnico del producto sin perder precisión: `8px` para campos de formulario y tarjetas, `12px` para contenedores principales y `9999px` (píldora completa) para botones de acción principales y etiquetas de estado.

```yaml
rounded:
  sm: 4px
  md: 8px
  lg: 12px
  full: 9999px
```

## Motion & Micro-interaction

Las transiciones son rápidas, nítidas y discretas: cambios de estado en botones y campos en `150ms`, y aparición de paneles (como el resultado del enlace generado o el acordeón de preguntas frecuentes) en `220ms` con desaceleración suave. Sin animaciones decorativas continuas.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 220ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

Todo el contenido está escrito en español neutro, directo y cercano, evitando tecnicismos innecesarios y promesas exageradas.

- **Tono:** Práctico, claro y confiable ("Tu WhatsApp, a un solo clic").
- **Mayúsculas:** Tipo oración en titulares, etiquetas y botones.
- **Acciones:** Verbos concretos orientados al resultado ("Crear mi enlace gratis →", "Copiar enlace", "Descargar código QR").
- **Restricción:** No inventar estadísticas, testimonios ni planes de precios; todo el foco está en generar el enlace al instante.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Accordion** → `@components/accordion.html` — `accordion-single`, `accordion-group`
- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
