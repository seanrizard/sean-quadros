# System Design Document: Sean Quadros Portfolio (Liquid Dark & Apple New Glassmorphism)

## 1. Conceito Visual & Identidade de Marca
O novo design do portfólio de **Sean Quadros** busca transmitir **poder, quebra de paradigma, tecnologia de ponta e desejo**. O conceito é um **"Liquid Dark & Apple New Glassmorphism"** inspirado em interfaces financeiras e analíticas de alta performance (como Cobalt e Wope) e nos princípios de design industrial da Apple (Apple VisionOS / macOS Sequoia liquid glass).

---

## 2. Paleta de Cores (Strict Compliance: Sem Degradê Roxo)

### Cores de Fundo (Backgrounds)
* **Obsidian Prime**: `#08090D` (Fundo principal ultra-profundo)
* **Deep Carbon**: `#0E1017` (Cards secundários e seções intercaladas)
* **Titanium Dark**: `#151821` (Elementos de controle e modais)

### Cores de Acento (Accents & Highlights)
* **Electric Cyan / Cyber Blue**: `#00D2FF` $\rightarrow$ `#3B82F6` (Fluxo de dados, links principais e botões primários)
* **Performance Emerald**: `#10B981` $\rightarrow$ `#00FF9D` (Métricas de crescimento, ROI e conquistas de vendas)
* **Specular White**: `rgba(255, 255, 255, 0.95)` (Títulos de alto contraste e bordas de vidro refletivo)
* **Muted Slate**: `#94A3B8` (Subtítulos, descrições e metadados)

---

## 3. Arquitetura "New Glassmorphism" (Apple Liquid Glass)

Para atingir a sensação de *objeto de desejo* e *tecnologia física refinada*, os cards e superfícies utilizarão:

```css
.apple-glass-card {
  background: linear-gradient(
    135deg, 
    rgba(255, 255, 255, 0.07) 0%, 
    rgba(255, 255, 255, 0.02) 100%
  );
  backdrop-filter: blur(24px) saturate(190%);
  -webkit-backdrop-filter: blur(24px) saturate(190%);
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-top: 1px solid rgba(255, 255, 255, 0.22); /* Specular Top Highlight */
  box-shadow: 
    0 20px 50px rgba(0, 0, 0, 0.6),
    inset 0 1px 0 rgba(255, 255, 255, 0.15);
  border-radius: 24px;
  transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.4s ease;
}

.apple-glass-card:hover {
  transform: translateY(-4px) scale(1.01);
  border-color: rgba(0, 210, 255, 0.3);
  box-shadow: 
    0 30px 60px rgba(0, 0, 0, 0.8),
    0 0 30px rgba(0, 210, 255, 0.15),
    inset 0 1px 1px rgba(255, 255, 255, 0.3);
}
```

---

## 4. Substituição do Globo Obsidian: Vetor Animado "Nexus Growth Engine"

Substituição do antigo grafo de nós `obsidianNodes` por um **Vetor Animado Interativo / Canvas "Nexus Growth Engine"**:

* **Conceito**: Um núcleo tecnológico futurista de alta precisão que representa **RevOps, Inteligência de Dados, Performance Marketing e Quebra de Paradigma**.
* **Elementos Visuais**:
  1. **Anéis Concentricos Vetoriais & Grelha de Precisão**: Anéis HUD holográficos girando em velocidades e direções opostas com marcações de medição técnica.
  2. **Fluxos de Energia & Ondas de Crescimento**: Feixes vetoriais neon cyan/esmeralda pulsando em trajetórias curvas (representando funis de conversão, dados e escalabilidade).
  3. **Nodes de Impacto Interativos**: Pontos vetoriais reativos ao cursor que acendem ao passar o mouse, revelando indicadores chaves de performance (+340% ROI, R$ 1.2M RevOps, etc.).

---

## 5. Estrutura de Seções & Componentes

1. **Hero Section ("Objeto de Desejo & Poder")**:
   - Tipografia de alto impacto (`Plus Jakarta Sans` ou `Space Grotesk`) com texto degradê metálico (White $\rightarrow$ Cyan Silver).
   - Badges de autoridade com vidro translúcido e LED indicador ativo ("Available for Strategic RevOps & Growth").
   - Vetor "Nexus Growth Engine" no centro/direita com suporte a interação por ponteiro.

2. **Dashboard de Impacto (Inspirado em Wope & Cobalt)**:
   - Cards estilo HUD financeiro/analytics mostrando métricas consolidadas dos cases sem distorcer o [Cases.md](file:///home/bazzite/Área%20de%20trabalho/Site%20Sean/Cases.md).
   - Gráficos vetoriais SVG interativos integrados com visual ultra-clean.

3. **Showcase de Cases de Sucesso (Apple Liquid Glass Grid)**:
   - Cards com profundidade multi-camadas, overlays brilhantes em foco, tags luminosas e pré-visualização interativa.

4. **Navegação & Rodapé**:
   - Menu em pílula flutuante (Floating Liquid Dock) no estilo macOS / iOS.
   - Micro-interações táteis e feedback sonoro hápico visual.
