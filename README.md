# ✨ Phosqo - Cosmética Neón UV

## Especificación Técnica y Alcance

**Documento:** ESPEC-2026-004
**Versión:** 0.1
**Fecha:** diciembre de 2026
**Preparado por:** Ingeniería Frontend
**Estado:** Implementado · En mantenimiento y evolución

---

## 1. Resumen ejecutivo

**Phosqo** es una landing page editorial para una marca de cosmética neón reactiva a luz UV. El proyecto ofrece una experiencia visual interactiva y adaptable a diferentes dispositivos.

La aplicación esta desarrollada con React y TypeScript, utilizando Vite como herramienta de desarrollo y compilación. Su arquitectura esta basada en Feature-Sliced Design(FSD), con componentes reutilizables, separación de responsabilidades y organización modular.

**Demo en vivo:** <https://phosqo.netlify.app/>

**Repositorio:** <https://github.com/Lobonjulian/phosqo>

## 2. Alcance

### Incluido en el proyecto

- Header con logo, navegación.
- Hero con rotación automática de imagen.
- Sección About con contenido e información de la marca.
- Galería de productos.
- Sección de características de la marca.
- Sección de testimonios.
- Llamado a la acción final (CTA).
- Footer con información y navegación.
- Navegación mediante React Router.
- Página de error 404 para rutas inexistentes.
- Diseño adaptable a diferentes tamaños de pantalla.

### Fuera de alcance actual

- Backend propio.
- Autenticación de usuarios.
- Pasarela de pagos.
- Carrito de compras funcional.
- Gestion de pedidos.
- Panel administrativo.

Estas funcionalidades podrán incorporarse en futuras versiones.

## 3. Mapa de secciones

1. **Header:** identidad de marca y navegación.
2. **Hero:** presentación principal y contenido visual.
3. **About:** presentación de la marca.
4. **Descubre:** galería de productos.
5. **Donde la Belleza:** características y propuesta de valor.
6. **Testimonios:** experiencias y opiniones.
7. **CTA final:** llamado a la acción.
8. **Footer:** información complementaria y navegación.

## 4. Requisitos funcionales

Los siguientes requisitos representan el alcance funcional definido para el proyecto. Su estado debe actualizarse conforme se verifique cada comportamiento en la aplicación.

| ID    | Requisito                                                                               | Prioridad | Estado       |
| ----- | --------------------------------------------------------------------------------------- | --------- | ------------ |
| RF-01 | El header debe mostrar logo, nav con anclas funcionales, buscador expandible y registro | Alta      | Implementado |
| RF-02 | El hero debe rotar su imagen principal automáticamente cada 20 segundos                 | Media     | Implementado |
| RF-03 | Navegación de los CTA hacia sus secciones                                               | Alta      | En Curso     |
| RF-04 | About debe mostrar título, descripción, 3 estadísticas, botón e imagen desde datos      | Media     | En Curso     |
| RF-05 | Galería de productos                                                                    | Alta      | Implementado |
| RF-06 | Marquee debe ser reutilizable y renderizarse en 2 ubicaciones desde datos               | Media     | Implementado |
| RF-07 | Sección de características de marca                                                     | Media     | Implementado |
| RF-08 | Sección de testimonios                                                                  | Media     | Implementado |
| RF-09 | El CTA final                                                                            | Baja      | En Curso     |
| RF-10 | Footer con información y navegación                                                     | Alta      | Implementado |

## 5. Requisitos no funcionales

| ID     | Requisito                                                                            | Estado       |
| ------ | ------------------------------------------------------------------------------------ | ------------ |
| RNF-01 | React 19 con TypeScript                                                              | Implementado |
| RNF-02 | Fidelidad visual al diseño de referencia                                             | En Curso     |
| RNF-03 | Arquitectura FSD.                                                                    | Implementado |
| RNF-04 | CSS semántico con nomenclatura BEM y design tokens; sin estilos en línea ni Tailwind | En Curso     |
| RNF-05 | HTML semántico, contraste legible y navegación por teclado                           | En Curso     |
| RNF-06 | Diseño responsive (móvil, tablet y desktop)                                          | En Curso     |
| RNF-07 | Vite como herramienta de build                                                       | Implementado |
| RNF-08 | Control de calidad mediante lint                                                     | Implementado |
| RNF-09 | Pruebas automatizadas con Vitest                                                     | Configurado  |

## 6. Stack Tecnológico

> ![React](https://img.shields.io/badge/React-19+-61DAFB?style=flat&logo=react)
> ![TypeScript](https://img.shields.io/badge/TypeScript-Strict-3178C6?style=flat&logo=typescript)
> ![React Router 8](https://img.shields.io/badge/React_Router-8-CA4245?style=flat&logo=reactrouter&logoColor=white)
> ![Vite](https://img.shields.io/badge/Vite-Bundler-646CFF?style=flat&logo=vite)
> ![PNPM](https://img.shields.io/badge/PNPM-Package%20Manager-F69220?style=flat&logo=pnpm)
> ![Testing Library](https://img.shields.io/badge/Testing_Library-Tests-E33332?style=flat&logo=testinglibrary&logoColor=white)
> ![Oxfmt](https://img.shields.io/badge/Oxfmt-Formatter-111111?style=flat)
> ![Oxlint](https://img.shields.io/badge/Oxlint-Linter-FFB020?style=flat)
> ![CSS3](https://img.shields.io/badge/CSS3-BEM%20%2B%20Tokens-1572B6?style=flat&logo=css3)
> ![CI](https://github.com/Lobonjulian/phosqo/actions/workflows/ci.yml/badge.svg)
> ![Netlify](https://img.shields.io/badge/deploy-Netlify-00C7B7)

## 7. Arquitectura del proyecto

Phosqo utiliza una arquitectura basada en Feature-Sliced Design (FSD), organizada en capas con responsabilidades diferenciadas.

### Estructura de directorios

```text
src/
├── entities/
│   ├── about/
│   ├── hero/
│   ├── home-feature/
│   ├── product/
│   └── testimonial/
│
├── features/
│   └── rotate-hero/
│
├── layouts/
│   └── main-layout/
│
├── pages/
│   ├── collections/
│   ├── home/
│   ├── how-it-works/
│   ├── not-found/
│   ├── product/
│   └── testimonial/
│
├── shared/
│   ├── lib/
│   ├── styles/
│   └── ui/
│
├── test/
│
└── widgets/
    ├── about/
    ├── features-showcase/
    ├── final-cta/
    ├── header/
    ├── hero-showcase/
    ├── product-gallery/
    ├── site-footer/
    └── testimonial-wall/
```

### Responsabilidades de las capas

- **Entities:** modelos y conceptos del dominio.
- **Features:** funcionalidades e interacciones específicas.
- **Widgets:** bloques completos de interfaz.
- **Pages:** composición de páginas y rutas.
- **Shared:** componentes, estilos y utilidades compartidas.
- **Layouts:** estructuras visuales comunes.

## 8. Requisitos de instalación

Para trabajar con el proyecto se requiere:

- Node.js 24.
- pnpm 12.

## 9. Instalación y configuración

Clonar el repositorio:

```bash
git clone https://github.com/Lobonjulian/phosqo.git`
```

Entrar al directorio:

```bash
cd phosqo
```

Instalar las dependencias:

```bash
pnpm install
```

Crear el archivo .env a partir de .env.example.

Variable de entorno:

```env
VITE_SITE_URL=https://phosqo.netlify.app
```

## 10. Comandos disponibles

| Comando      | Descripción                                  |
| ------------ | -------------------------------------------- |
| pnpm dev     | Inicia el servidor de desarrollo             |
| pnpm build   | Comprueba TypeScript y genera la compilación |
| pnpm preview | Muestra la versión de producción             |
| pnpm lint    | Ejecuta el análisis estático                 |
| pnpm format  | Formatea los archivos del proyecto           |
| pnpm test    | Ejecuta las pruebas con cobertura            |

## 11. Compilación y despliegue

Generar la compilación de producción:

```bash
pnpm build
```

Los archivos optimizados se generan en:

```bash
dist/
```

Para ver la compilación:

```bash
pnpm preview
```

**Plataforma de despliegue:** Netlify.

URL: <https://phosqo.netlify.app/>

## 12. Calidad y automatización

El proyecto dispone de herramientas para verificar la calidad del código:

- Oxlint para análisis estático.
- TypeScript para comprobación de tipos durante la compilación.
- Vitest y Testing Library para pruebas automatizadas.
- Oxfmt para mantener un formato consistente.

## 13. Licencia

Este proyecto se distribuye bajo la licencia MIT.

## 👨‍💻 Autor

[@Lobonjulian](https://github.com/Lobonjulian) - Desarrollador Frontend

> No solo aprendí a codificar. Aprendí a pensar como arquitecto.
