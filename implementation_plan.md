# Implementation Plan - Sean Quadros Portfolio (Futuristic / Crypto UI)

We will build a high-end, premium portfolio website for Sean Quadros. The site will feature a futuristic, dark-themed crypto UI aesthetic with glowing accents, glassmorphic cards, custom animations, and responsive interactive elements.

## Proposed Architecture & Design

### Theme & Colors
- **Background**: Deep cyber black/dark blue (`#030712`, `#0b0f19`)
- **Accents**: Neon Cyan (`#00f2fe`), Electric Purple (`#4facfe` or `#a18cd1`), and Neon Green (`#05ffc4`)
- **Fonts**: `Space Grotesk` (for futuristic UI text) and `Orbitron` (for headings/accents) via Google Fonts.
- **Styling**: Vanilla CSS with custom properties (CSS variables), backdrop-filters, neon glows, and custom grid/flex layouts.

### Structure
1. **Header/Nav**: Minimalistic fixed header with logo, dynamic system status indicator, and quick links.
2. **Hero Section**:
   - Title: "Sean Quadros" (glowing, cybernetic typography)
   - Subtitle: "Marketing e tecnologia"
   - Background: CSS-based grid lines or floating particles simulating a digital grid.
3. **Cases Section**:
   - A list/table layout (like a crypto terminal or token list).
   - Rows representing each case:
     - Case 1: Website Creation & Customization
     - Case 2: Digital Marketing Strategy Development
     - Case 3: Inbound & Account-Based Marketing (ABM)
     - Case 4: CRM Implementation & Integration
   - Each row is interactive: hovering triggers neon borders, custom tooltips, or smooth accordion details.
4. **Footer**:
   - Clean, modern layout.
   - Dynamic system load stats (to enhance the crypto/terminal aesthetic).
   - Links to LinkedIn and Instagram with cyber-hover effects.

## Proposed Changes

### [NEW] [index.html](file:///var/home/bazzite/Área%20de%20trabalho/Site%20Sean/index.html)
Main HTML file containing the structure of the site, metadata for SEO, semantic HTML elements, and links to external fonts and styles.

### [NEW] [styles.css](file:///var/home/bazzite/Área%20de%20trabalho/Site%20Sean/styles.css)
Main stylesheet containing:
- CSS variables for the color palette, fonts, and animation times.
- Global styles and reset.
- Glassmorphism mixin/styles (`backdrop-filter: blur(12px) saturate(180%)`).
- Keyframe animations (text glow, background particle drift, scanning line effect).
- Grid layout for the crypto-style cases list.

### [NEW] [app.js](file:///var/home/bazzite/Área%20de%20trabalho/Site%20Sean/app.js)
Vanilla JS to add interactive touches:
- Smooth scroll and reveal effects.
- Dynamic data injection or micro-interactions (e.g. interactive case expansion, dynamic timestamp for the "crypto UI" status header).
- Interactive background grid response.

## Verification Plan

### Manual Verification
- Test responsiveness across mobile, tablet, and desktop layouts.
- Inspect the visual quality of CSS animations and glassmorphism.
- Verify that LinkedIn and Instagram links open in a new tab correctly.
