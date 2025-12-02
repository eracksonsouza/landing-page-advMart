# 🏛️ Landing Page Profissional

> Uma landing page profissional e moderna com foco em conversão e experiência do usuário.

## 📖 Sobre o Projeto

Esta landing page foi desenvolvida para apresentar serviços profissionais de forma elegante e eficaz. O site combina design sofisticado com alta performance, oferecendo uma experiência fluida em qualquer dispositivo.

### ✨ Destaques

- 🎯 **Alta Taxa de Conversão**: Design estratégico focado em captar leads qualificados
- ⚡ **Performance Otimizada**: Carregamento rápido com otimizações do Next.js 15
- 📱 **100% Responsivo**: Experiência perfeita em desktop, tablet e mobile
- 🎨 **Design Moderno**: Interface elegante e profissional com paleta dourada/preta
- ♿ **Acessível**: Seguindo boas práticas de acessibilidade web
- 📧 **Formulário Validado**: Captura de leads com validação robusta (Zod + React Hook Form)

## 🎬 Preview do Site

### 🏠 Página Inicial

**[ADICIONAR PRINT AQUI]**

> Hero Section impactante com vídeo em background e overlay escuro para destacar o call-to-action principal. O título comunica claramente a proposta de valor da empresa.

---

### 📊 Seção de Estatísticas

**[ADICIONAR PRINT AQUI]**

> Cards de clientes mostrando credibilidade através de números: casos resolvidos, clientes atendidos e anos de experiência.

---

### 💼 Seção Sobre

**[ADICIONAR PRINT AQUI]**

> Seção "Sobre" com layout em duas colunas: vídeo institucional à esquerda e informações da empresa à direita, destacando os diferenciais competitivos através de ícones check personalizados.

---

### 🎯 Seção de Soluções

**[ADICIONAR PRINT AQUI - Desktop]**

**[ADICIONAR PRINT AQUI - Mobile]**

> Carrossel interativo e responsivo que apresenta as soluções oferecidas. Adapta-se automaticamente ao tamanho da tela:
>
> - **Desktop**: Exibe 3 cards simultaneamente
> - **Tablet**: Exibe 2 cards
> - **Mobile**: Exibe 1 card por vez
>
> Inclui navegação intuitiva com setas e indicadores de progresso.

---

### 📞 Formulário de Contato

**[ADICIONAR PRINT AQUI]**

> Formulário completo com validação em tempo real, feedback visual e integração com WhatsApp para atendimento imediato. Layout em duas colunas com informações de contato ao lado.

---

## 🚀 Performance & Otimizações

### ⚡ Velocidade de Carregamento

**[ADICIONAR PRINT DO LIGHTHOUSE/PAGESPEED AQUI]**

- ✅ First Contentful Paint (FCP): < 1.5s
- ✅ Largest Contentful Paint (LCP): < 2.5s
- ✅ Time to Interactive (TTI): < 3.5s
- ✅ Cumulative Layout Shift (CLS): < 0.1

### 🎯 Técnicas Aplicadas

1. **Next.js 15 App Router**

   - Server Components para renderização otimizada
   - Streaming e Suspense boundaries
   - Geração estática de páginas

2. **Otimização de Imagens**

   - Componente `next/image` para lazy loading automático
   - WebP com fallback
   - Responsive images com múltiplos tamanhos

3. **Vídeo Background Otimizado**

   - Formatos MP4 e WebM para compatibilidade
   - Poster image para carregamento instantâneo
   - Autoplay sem som para melhor UX

4. **CSS Otimizado**
   - Tailwind CSS com purge automático
   - CSS crítico inline
   - Zero CSS não utilizado no bundle final

## 📱 Responsividade

O site foi desenvolvido com abordagem **mobile-first** e testado em:

- 📱 **Mobile**: 320px - 767px
- 📱 **Tablet**: 768px - 1023px
- 💻 **Desktop**: 1024px - 1920px+

**[ADICIONAR PRINTS DAS 3 VERSÕES LADO A LADO AQUI]**

### Breakpoints Principais

```css
sm:  640px  /* Mobile grande */
md:  768px  /* Tablet */
lg:  1024px /* Desktop */
xl:  1280px /* Desktop grande */
2xl: 1536px /* Telas grandes */
```

## 🛠️ Tecnologias Utilizadas

### Core

- **Next.js 15** - Framework React com App Router
- **React 19** - Biblioteca UI com Server Components
- **TypeScript** - Tipagem estática e segurança de código

### Formulários & Validação

- **Zod** - Schema validation
- **React Hook Form** - Gerenciamento de formulários
- **@hookform/resolvers** - Integração Zod + RHF

### Estilização

- **Tailwind CSS** - Framework CSS utilitário
- **PostCSS** - Processamento CSS
- **Lucide React** - Ícones modernos

### Ferramentas de Desenvolvimento

- **ESLint** - Linting de código
- **Bun** - Runtime e package manager rápido

## 🎨 Design System

### Paleta de Cores

```css
Primária (Dourado):   #C3B382
Hover Dourado:        #b5a372
Secundária (Escuro):  #1a1a1a
Texto Claro:          #ffffff
Texto Escuro:         #1f2937
Cinza Médio:          #6b7280
```

### Tipografia

- **Heading**: Inter (Bold, 2xl-6xl)
- **Body**: Inter (Regular, base-xl)
- **Buttons**: Inter (Medium, sm-lg)

## 📂 Estrutura de Componentes

```
src/
├── app/
│   ├── page.tsx                 # Página principal (composition)
│   ├── layout.tsx               # Layout raiz com metadata
│   ├── globals.css              # Estilos globais e Tailwind
│   └── actions/
│       └── contato.action.ts    # Server Action para formulário
│
├── components/
│   ├── Header/                  # Navegação principal
│   ├── Footer/                  # Rodapé com links e redes sociais
│   ├── Card-clients/            # Cards de estatísticas
│   └── _components/
│       ├── SobreSection.tsx     # Seção institucional
│       ├── SolucoesSection.tsx  # Carrossel de soluções
│       └── ContatoSection.tsx   # Formulário de contato
│
└── lib/
    └── schemas/
        └── contato.schema.ts    # Schema Zod para validação
```

## 🚀 Como Executar

### Pré-requisitos

- Node.js 18+ ou Bun
- Git

### Instalação

```bash
# Clone o repositório
git clone <url-do-repositorio>
cd landingpage-advogado

# Instale as dependências (com Bun)
bun install

# Ou com npm/yarn/pnpm
npm install
```

### Desenvolvimento

```bash
# Inicie o servidor de desenvolvimento
bun run dev

# Acesse no navegador
http://localhost:3000
```

### Build de Produção

```bash
# Gere a build otimizada
bun run build

# Execute em modo produção
bun run start
```

## 📊 Funcionalidades Principais

### 1. Hero Section com Vídeo

- Vídeo em loop no background
- Overlay escuro para contraste
- CTA destacado
- Responsivo com ajuste de tamanhos

### 2. Carrossel de Soluções

- Navegação com setas laterais
- Indicadores de progresso
- Adaptação automática (1/2/3 cards)
- Transições suaves

### 3. Formulário de Contato Inteligente

- Validação em tempo real
- Mensagens de erro específicas
- Feedback de loading durante envio
- Reset automático após sucesso
- Server Actions do Next.js

### 4. Seção de Estatísticas

- Cards com números de impacto
- Ícones personalizados
- Layout grid responsivo

## 🔒 Validações & Segurança

- ✅ Validação de formulário com Zod
- ✅ Sanitização de inputs
- ✅ Server Actions para processamento seguro
- ✅ CSRF protection (built-in Next.js)
- ✅ Rate limiting (implementável)

## 🎯 SEO & Metadata

```typescript
// Metadata otimizada no layout.tsx
export const metadata: Metadata = {
  title: "Título do Site | Especialistas",
  description: "Descrição otimizada para SEO com palavras-chave relevantes.",
  keywords: ["palavra-chave-1", "palavra-chave-2", "palavra-chave-3"],
  // ... Open Graph, Twitter Cards, etc.
};
```

## 📈 Próximas Melhorias

- [ ] Implementar sistema de blog
- [ ] Adicionar chat ao vivo
- [ ] Integrar CRM para leads
- [ ] Implementar testes automatizados (Jest + Testing Library)
- [ ] Adicionar animações com Framer Motion
- [ ] Implementar Google Analytics
- [ ] Adicionar mais idiomas (i18n)

## 📞 Contato

Para dúvidas sobre o projeto, entre em contato através do formulário no site ou pelas redes sociais.

---

**Desenvolvido com 💛 usando Next.js 15 + TypeScript**
