# Design para Reorganização do Projeto

## Visão Geral

Este documento apresenta o design detalhado para reorganizar a estrutura do projeto Next.js, eliminando redundâncias e criando uma arquitetura mais limpa e escalável. O design foca em melhorar a organização de componentes, assets, documentação e configurações.

## Arquitetura

### Estrutura Atual vs. Proposta

**Estrutura Atual:**

```
├── .claude/
├── .kiro/
├── .next/
├── .vscode/
├── AnimatedSectionHeader.md (arquivo solto na raiz)
├── assets/
│   └── Logo_branca_v2.png
├── public/
│   ├── assets/
│   │   └── Logo_branca_v2.png (duplicado)
│   └── logo.png
├── src/
│   ├── app/
│   ├── components/
│   │   ├── blocks/
│   │   ├── sections/
│   │   │   └── header/ (pasta vazia)
│   │   ├── ui/ (muitos componentes misturados)
│   │   └── footer-section.tsx (arquivo solto)
│   ├── lib/
│   └── styles/ (pasta vazia)
```

**Estrutura Proposta (Organizada por Seções da Página):**

```
├── .claude/
├── .kiro/
├── .next/
├── .vscode/
├── docs/
│   └── components/
│       └── AnimatedSectionHeader.md
├── public/
│   ├── images/
│   │   ├── logos/
│   │   │   ├── logo-complete.png (logo com texto - Logo_branca_v2.png)
│   │   │   └── logo-icon.png (apenas símbolo - logo.png)
│   │   └── (outros assets de imagem)
│   └── icons/ (para futuros ícones SVG)
├── src/
│   ├── app/
│   ├── components/
│   │   ├── sections/
│   │   │   ├── 01-header/
│   │   │   │   ├── navigation.tsx
│   │   │   │   └── mobile-menu.tsx
│   │   │   ├── 02-hero/
│   │   │   │   ├── hero-section.tsx
│   │   │   │   ├── hero-main.tsx
│   │   │   │   ├── digital-serenity-animated-landing-page.tsx
│   │   │   │   └── optimized-orb.tsx
│   │   │   ├── 03-resources/
│   │   │   │   ├── resources-section.tsx
│   │   │   │   ├── features.tsx
│   │   │   │   └── features-6.tsx
│   │   │   ├── 04-integration/
│   │   │   │   ├── integration-section.tsx
│   │   │   │   └── database-with-rest-api.tsx
│   │   │   ├── 05-three-cards/
│   │   │   │   ├── three-cards-section.tsx
│   │   │   │   └── 3d-pin.tsx
│   │   │   ├── 06-ai-timeline/
│   │   │   │   └── radial-orbital-timeline.tsx
│   │   │   ├── 07-testimonials/
│   │   │   │   ├── testimonials-with-marquee.tsx
│   │   │   │   └── testimonial-card.tsx
│   │   │   ├── 08-bento-grid/
│   │   │   │   ├── bento-section.tsx
│   │   │   │   └── bento-grid.tsx
│   │   │   ├── 09-tools-integration/
│   │   │   │   └── tools-section.tsx
│   │   │   ├── 10-faq/
│   │   │   │   └── faq-section.tsx
│   │   │   ├── 11-process/
│   │   │   │   └── process-section.tsx
│   │   │   ├── 12-contact/
│   │   │   │   └── contact-section.tsx
│   │   │   └── 13-footer/
│   │   │       ├── footer.tsx
│   │   │       └── footer-section.tsx
│   │   └── ui/
│   │       ├── buttons/
│   │       │   ├── button.tsx
│   │       │   ├── rainbow-button.tsx
│   │       │   ├── shiny-button.tsx
│   │       │   └── shiny-button-contact.tsx
│   │       ├── cards/
│   │       │   ├── card.tsx
│   │       │   └── spotlight-card.tsx
│   │       ├── effects/
│   │       │   ├── meteors.tsx
│   │       │   ├── glowing-effect.tsx
│   │       │   ├── sparkles-text.tsx
│   │       │   ├── gradient-text.tsx
│   │       │   ├── bg-pattern.tsx
│   │       │   └── threads.tsx
│   │       ├── forms/
│   │       │   ├── avatar.tsx
│   │       │   └── badge.tsx
│   │       ├── navigation/
│   │       │   └── marquee.tsx
│   │       └── layout/
│   │           ├── container-scroll.tsx
│   │           ├── animated-group.tsx
│   │           └── animated-section-header.tsx
│   ├── lib/
│   │   ├── utils/
│   │   │   ├── index.ts (utils.ts)
│   │   │   └── mouse-tracker.ts
│   │   ├── hooks/
│   │   ├── types/
│   │   └── constants/
│   └── styles/
│       └── globals.css
```

## Componentes e Interfaces

### 1. Reorganização de Componentes UI

**Problema Atual:**

- Pasta `ui/` com 30+ componentes misturados
- Componentes de diferentes tipos no mesmo nível
- Dificulta localização e manutenção

**Solução:**
Categorizar componentes por funcionalidade:

```
src/components/ui/
├── buttons/
│   ├── button.tsx
│   ├── rainbow-button.tsx
│   ├── shiny-button.tsx
│   └── shiny-button-contact.tsx
├── cards/
│   ├── card.tsx
│   ├── testimonial-card.tsx
│   ├── spotlight-card.tsx
│   └── 3d-pin.tsx
├── effects/
│   ├── meteors.tsx
│   ├── glowing-effect.tsx
│   ├── sparkles-text.tsx
│   ├── gradient-text.tsx
│   ├── bg-pattern.tsx
│   └── threads.tsx
├── forms/
│   ├── avatar.tsx
│   └── badge.tsx
├── navigation/
│   └── marquee.tsx
└── layout/
    ├── container-scroll.tsx
    ├── bento-grid.tsx
    ├── bento-section.tsx
    └── animated-group.tsx
```

### 2. Reorganização de Seções (Por Ordem da Página)

**Problema Atual:**

- Componentes de seção misturados com UI
- Pasta `sections/header/` vazia
- `footer-section.tsx` solto na raiz de components
- Componentes de diferentes seções espalhados sem organização clara

**Solução - Estrutura Numerada por Seção:**

```
src/components/sections/
├── 01-header/
│   ├── navigation.tsx
│   └── mobile-menu.tsx
├── 02-hero/
│   ├── hero-section.tsx
│   ├── hero-main.tsx
│   ├── digital-serenity-animated-landing-page.tsx
│   └── optimized-orb.tsx
├── 03-resources/
│   ├── resources-section.tsx
│   ├── features.tsx
│   └── features-6.tsx
├── 04-integration/
│   ├── integration-section.tsx
│   └── database-with-rest-api.tsx
├── 05-three-cards/
│   ├── three-cards-section.tsx
│   └── 3d-pin.tsx
├── 06-ai-timeline/
│   └── radial-orbital-timeline.tsx
├── 07-testimonials/
│   ├── testimonials-with-marquee.tsx
│   └── testimonial-card.tsx
├── 08-bento-grid/
│   ├── bento-section.tsx
│   └── bento-grid.tsx
├── 09-tools-integration/
│   └── tools-section.tsx
├── 10-faq/
│   └── faq-section.tsx
├── 11-process/
│   └── process-section.tsx
├── 12-contact/
│   └── contact-section.tsx
└── 13-footer/
    ├── footer.tsx
    └── footer-section.tsx
```

**Vantagens desta Abordagem:**

- **Ordem Visual**: Numeração reflete a ordem das seções na página
- **Isolamento**: Cada seção tem seus próprios componentes
- **Manutenção**: Fácil localizar e modificar seções específicas
- **Escalabilidade**: Adicionar novas seções sem conflitos
- **Colaboração**: Diferentes desenvolvedores podem trabalhar em seções diferentes
- **Prevenção de Conflitos**: Evita conflitos de nomenclatura entre arquivos
- **Organização Lógica**: Estrutura espelha a estrutura visual da página
- **Facilita Refatoração**: Mudanças em uma seção não afetam outras

### 3. Reorganização de Layout

**Solução:**

```
src/components/layout/
├── header/
│   └── (futuros componentes de header)
└── footer/
    ├── footer.tsx
    └── footer-section.tsx
```

## Modelos de Dados

### 1. Estrutura de Assets

**Problema Atual:**

- Logos em locais diferentes (`assets/` e `public/assets/`)
- Nomenclatura inconsistente
- Estrutura plana sem categorização

**Solução:**

```
public/
├── images/
│   ├── logos/
│   │   ├── logo-complete.png (logo com texto - Logo_branca_v2.png)
│   │   └── logo-icon.png (apenas símbolo - logo.png)
│   └── (outros assets de imagem)
└── icons/
    └── (para futuros ícones SVG)
```

### 2. Estrutura de Documentação

**Problema Atual:**

- `AnimatedSectionHeader.md` na raiz do projeto
- Documentação misturada com código

**Solução:**

```
docs/
├── components/
│   └── AnimatedSectionHeader.md
├── setup/
│   └── (futuras documentações de setup)
└── README.md (se necessário)
```

### 3. Estrutura de Utilitários

**Problema Atual:**

- Apenas `utils.ts` e `mouse-tracker.ts` em `lib/`
- Sem organização para crescimento futuro

**Solução:**

```
src/lib/
├── utils/
│   ├── index.ts (re-export de utils.ts)
│   ├── cn.ts (class name utilities)
│   └── mouse-tracker.ts
├── hooks/
│   └── (futuros custom hooks)
├── types/
│   └── index.ts (tipos compartilhados)
└── constants/
    └── (futuras constantes)
```

## Tratamento de Erros

### 1. Validação de Imports

- Verificar todos os imports após reorganização
- Atualizar paths conforme nova estrutura
- Manter compatibilidade com alias `@/`

### 2. Verificação de Dependências

- Identificar componentes não utilizados
- Verificar dependências circulares
- Validar exports/imports

### 3. Backup e Rollback

- Criar backup da estrutura atual
- Implementar mudanças incrementalmente
- Possibilidade de rollback em caso de problemas

## Estratégia de Testes

### 1. Testes de Importação

- Verificar se todos os imports funcionam após reorganização
- Testar build do projeto
- Validar funcionamento em desenvolvimento

### 2. Testes de Funcionalidade

- Verificar se componentes ainda funcionam corretamente
- Testar navegação e interações
- Validar assets carregam corretamente

### 3. Testes de Performance

- Comparar tempo de build antes/depois
- Verificar se não há degradação de performance
- Validar otimizações do bundler

## Convenções e Padrões

### 1. Nomenclatura de Arquivos

- **Componentes:** PascalCase (ex: `ButtonComponent.tsx`)
- **Utilitários:** camelCase (ex: `mouseTracker.ts`)
- **Assets:** kebab-case (ex: `logo-white.png`)
- **Pastas:** kebab-case (ex: `ui-components/`)

### 2. Estrutura de Exports

- Index files para re-exports quando apropriado
- Named exports preferenciais
- Default exports apenas para componentes principais

### 3. Organização de Imports

- Imports externos primeiro
- Imports internos por categoria
- Imports relativos por último

## Benefícios Esperados

### 1. Manutenibilidade

- Localização mais rápida de componentes
- Estrutura lógica e previsível
- Facilita onboarding de novos desenvolvedores

### 2. Escalabilidade

- Estrutura preparada para crescimento
- Categorização permite adição fácil de novos componentes
- Separação clara de responsabilidades

### 3. Performance

- Eliminação de arquivos duplicados
- Melhor tree-shaking
- Imports mais eficientes

### 4. Experiência do Desenvolvedor

- Navegação mais intuitiva
- Menos tempo procurando arquivos
- Estrutura consistente com padrões da comunidade
