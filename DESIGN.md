# System Design Document: Sean Quadros Portfolio (Liquid Dark & Apple Authentic Liquid Glassmorphism)

## 1. Conceito Visual & Identidade de Marca
O design do portfólio de **Sean Quadros** foca na estética de **alta tecnologia de luxo, poder, cinza titanium premium e transparência de vidro líquido autêntica (Apple Liquid Glass)**.

---

## 2. Paleta de Cores (Pure Premium Titanium Monochrome & Emerald)

### Cores de Fundo (Backgrounds)
* **Obsidian Prime**: `#07080B` (Fundo principal profundo)
* **Deep Carbon**: `#0D0F14` (Cards e seções de suporte)
* **Titanium Dark**: `#14161D` (Controles e modais)

### Cores de Acento & Tipografia (Sem Roxo & Sem Azul)
* **Pure Specular White**: `#FFFFFF` (Títulos e bordas especulares refletivas)
* **Platinum Silver**: `#F1F5F9` / `#CBD5E1` (Subtítulos e botões principais)
* **Graphite Muted**: `#64748B` / `#94A3B8` (Texto secundário e rótulos de dados)
* **Performance Emerald**: `#10B981` $\rightarrow$ `#00FF9D` (Único acento de cor mantido para métricas de ROI e conquistas)

---

## 3. Arquitetura Apple Authentic Liquid Glassmorphism

Propriedades físicas de vidro líquido:
1. **Camadas de Vidro**: Efeito de vidro polido multicamada usando `linear-gradient` especular.
2. **Refração e Difusão**: `backdrop-filter: blur(36px) saturate(210%)`.
3. **Bordas de Luz Rim Light**: Bordas com brilho superior de 1px (`border-top: 1px solid rgba(255, 255, 255, 0.38)`).
4. **Sem Animação Factual de Movimento em Hover**: Conforme diretriz do usuário, os cards permanecem estáticos no hover, sem inclinação 3D nem deslocamento físico (`transform: none !important`), alterando sutilmente apenas o brilho da borda refletiva.

---

## 4. Vetor "Nexus Growth Engine"

* **Visual**: Renderização monocromática em prata/titânio e esmeralda.
* **Comportamento**: Vetor integrado organicamente no Hero via máscara de transparência radial (`hero-vector-fade`).
