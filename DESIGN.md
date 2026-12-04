---
name: Craftie
description: Una mesa de trabajo en carbón cálido donde las paletas del usuario son lo único con color vivo.
colors:
  # Tema oscuro "Graphite" (predeterminado). El tema claro usa los mismos roles en neutros cálidos.
  bg: "#181715"
  canvas: "#121110"
  surface: "#201f1c"
  surface-raised: "#2a2825"
  ink: "#f2eee7"
  muted: "#b8b2a8"
  faint: "#8c867d"
  line: "#2e2c29"
  line-soft: "#262421"
  border: "#46433e"
  primary: "#f2eee7"
  primary-hover: "#ffffff"
  on-primary: "#181715"
  accent: "#8fb4ff"
  attention: "#f0c27b"
  attention-bg: "#3a2e1d"
  clay: "#e8875b"
  pass: "#9bd69f"
  fail: "#f59a8c"
typography:
  display:
    fontFamily: "Lora, Georgia, serif"
    fontSize: "1.75rem"
  headline:
    fontFamily: "Lora, Georgia, serif"
    fontSize: "1.125rem"
  body:
    fontFamily: "Nunito, system-ui, sans-serif"
    fontSize: "1rem"
  label:
    fontFamily: "Nunito, system-ui, sans-serif"
    fontSize: "0.8125rem"
  caption:
    fontFamily: "Nunito, system-ui, sans-serif"
    fontSize: "0.75rem"
rounded:
  sm: "8px"
  md: "12px"
  lg: "16px"
  control: "10px"
  card: "16px"
  pill: "999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "12px"
  lg: "16px"
  xl: "24px"
  2xl: "32px"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.control}"
  button-primary-hover:
    backgroundColor: "{colors.primary-hover}"
  swatch:
    rounded: "{rounded.md}"
    size: "48px"
---

# Design System: Craftie

## Overview

**Creative North Star: "La mesa de muestras"**

Craftie es una mesa de trabajo neutra donde las paletas del usuario se ponen a prueba como muestras sobre un tablero. La interfaz sostiene las muestras y no compite con ellas: el chrome es carbón cálido sin tono propio, así que todo el color en pantalla viene de la paleta del usuario.

El tema oscuro **Graphite** es el predeterminado (`data-theme='dark'`). Existe un tema claro con los mismos roles en neutros cálidos (crema y piedra), sin verde.

**Key Characteristics:**
- Fondo carbón cálido (`#181715`), paneles un tono más claro (`#201f1c`) y lienzo casi negro (`#121110`) con una cuadrícula de puntos.
- Un solo acento de interfaz: coral terracota (`#e8875b`), reservado a la pestaña activa.
- La paleta del usuario manda: columnas a toda altura, nunca recortadas por el chrome.
- Lora para títulos, Nunito para todo lo demás.
- WCAG primero: la herramienta cumple lo que valida.

## Colors

Neutros cálidos sin tinte verde. El coral marca la pestaña activa, el ámbar solo avisa.

### Primary
- **Crema** (`#f2eee7`, texto `#181715`): botón primario, foco y acciones críticas. En tema claro, tinta (`#1e1c19`) con texto blanco.

### Secondary
- **Azul de enlace** (`#8fb4ff`; claro `#2457c5`): enlaces secundarios y estados informativos. No se usa como fondo.

### Neutral
- **Carbón** (`#181715`): fondo de página. Claro: `#faf8f5`.
- **Lienzo** (`#121110`): área de trabajo detrás de las paletas. Claro: `#efece6`.
- **Superficie** (`#201f1c`) y **Superficie elevada** (`#2a2825`): paneles, inputs y filas.
- **Texto** (`#f2eee7`) y **Texto suave** (`#b8b2a8`): texto principal y secundario. `faint` es solo decorativo (no llega a 4.5:1).
- **Línea** (`#2e2c29`, `#262421`) y **Borde** (`#46433e`): divisores y bordes de 1px. Los bordes de campos necesitan 3:1.

### Acento
- **Coral terracota** (`#e8875b`; claro `#a84b28`): solo la pestaña activa y su número de paso.
- **Ámbar de aviso** (`#f0c27b` sobre `#3a2e1d`): atención, nunca decoración.
- **Aprobado** (`#9bd69f`) y **Fallo** (`#f59a8c`): resultado WCAG. Siempre con texto o icono, no solo color.

### Named Rules
**The Palette First Rule.** Los únicos bloques de color saturado son los swatches y previews del usuario. El chrome se queda en neutros.
**The One Accent Rule.** El coral solo marca dónde estás; no se usa en fondos, botones ni texto largo.

## Typography

**Display Font:** Lora (con Georgia, serif)
**Body Font:** Nunito (con system-ui, sans-serif)

### Hierarchy
- **Display** (1.75rem): título de pantalla.
- **Headline** (1.125rem): secciones dentro de un paso.
- **Body** (1rem): texto y ayudas. Prosa de 65 a 75ch.
- **Label** (0.8125rem): controles, badges WCAG, valores hex.
- **Caption** (0.75rem): conteos y chips.

### Named Rules
**The Two Voices Rule.** Lora solo en display y headline; Nunito en el resto, incluidos botones, inputs y tablas. Las vistas previas usan las fuentes del usuario, no las de Craftie.

## Layout

Espacio base de 4px con pasos de 4, 8, 12, 16, 24 y 32px. Lienzo central con puntos sutiles (`canvas-dots`). En el paso Colores la paleta ocupa todo el ancho y las herramientas del sistema viven en el cajón inferior «Colores del sistema»; Tipografía y Guía de marca conservan su panel lateral.

La cabecera lleva solo marca, nombre del proyecto, pasos, idioma y Exportar. El nombre del proyecto abre un menú con Mis proyectos, Docs, tema y la guía rápida.

### Navegación: un patrón por nivel
1. **Pasos** (cabecera): Colores · Tipografía · Guía de marca. Pestañas con número y línea coral de 3px. Colores muestra una píldora ámbar «N por corregir» mientras haya pares bajo AA.
2. **Secciones del panel**: pestañas dentro de un paso, en la fila superior del panel.
3. **Vista** (lienzo): control segmentado. Colores: Paleta · Tonos · Diseños; Tipografía: Escala · Espécimen · Artículo. Cambia cómo se ve lo mismo; nunca usa coral.
4. **Filtros**: chips con `aria-pressed`. No son pestañas.

Nunca se apilan dos niveles con la misma forma, y un botón no cambia de nombre al pulsarlo.

## Elevation & Depth

Profundidad por tono de superficie y bordes de 1px. Sombras suaves y neutras: `shadow-float` en elementos flotantes y `shadow-sm/md/lg` en popovers, paneles y la guía de marca.

## Shapes

Esquinas blandas. Controles de 10px, tarjetas de 16px, escala general de 8, 12, 16 y 20px, y píldoras de 999px.

## Components

### Buttons
- **Shape:** 10px de radio.
- **Primary:** fondo `primary`, texto `on-primary`; hover más claro.
- **Ghost:** sin fondo, texto tinta; hover con superficie elevada.
- **Focus:** anillo visible siempre.

### Palette columns (componente firma)
- Columnas verticales a toda altura en pantallas anchas; filas en móvil.
- Rol arriba; hex grande, nombre y chip de contraste ("Aa AA 10.9:1") abajo.
- Acciones al pasar el mouse (tonos, copiar, info, bloquear); la columna se ensancha un poco.
- **Selected:** contorno interior de 2px.

### Brand guide
- Documento en los colores y fuentes de la marca: portada, color, tipografía, accesibilidad (matriz de contraste) y piezas en uso.

### Inputs / Fields
- **Style:** fondo superficie elevada, borde de 1px con 3:1 de contraste, radio de 10px.
- **Focus:** borde de color primario y anillo.

## Do's and Don'ts

### Do:
- **Do** dejar que los colores del usuario sean el centro visual de cada pantalla.
- **Do** mostrar ratio y nivel AA/AAA con datos.
- **Do** usar neutros cálidos, no grises fríos ni verdes en el chrome.
- **Do** acompañar pass/fail con texto o icono.

### Don't:
- **Don't** copiar la interfaz de Coolors, Adobe Color ni otras herramientas comerciales; las columnas grandes son un patrón común y aquí llevan rol y contraste.
- **Don't** usar Inter por defecto, gradientes morados ni grids de tarjetas idénticas.
- **Don't** poner bordes laterales de color en tarjetas, alertas o listas.
- **Don't** usar texto con degradado ni glassmorphism decorativo.
- **Don't** esconder problemas de contraste detrás de grises elegantes.
