# AnimatedSectionHeader Component

## Arquivo

`/src/components/ui/animated-section-header.tsx`

## Descrição

Componente reutilizável que cria um efeito de entrada animado para cabeçalhos de seções, incluindo:

- Badge com RainbowButton (opcional)
- Título com fade-in
- Linha animada que "liga" do centro para as extremidades
- Descrição com fade-in

## Funcionalidades

- ✅ **Intersection Observer**: Detecta quando a seção entra na viewport
- ✅ **Fade-in progressivo**: Título, linha e descrição aparecem em sequência
- ✅ **Linha animada**: Efeito de "ligando" com duração de 3 segundos
- ✅ **Badge opcional**: RainbowButton customizável
- ✅ **Totalmente responsivo**: Funciona em todos os tamanhos de tela
- ✅ **Configurável**: Props para customizar todos os aspectos

## Props

```typescript
interface AnimatedSectionHeaderProps {
  badge?: string // Texto do badge (opcional)
  title: string // Título principal (obrigatório)
  description: string // Texto descritivo (obrigatório)
  showLine?: boolean // Mostrar linha animada (default: true)
  className?: string // Classes CSS adicionais (opcional)
}
```

## Exemplos de Uso

### Com badge

```tsx
<AnimatedSectionHeader
  badge='RECURSOS'
  title='Recursos que Fazem a Diferença'
  description='Descubra um ecossistema completo de ferramentas projetadas para maximizar sua produtividade'
/>
```

### Seção Timeline IA

```tsx
<AnimatedSectionHeader
  badge='JORNADA IA'
  title='Sua Jornada de Transformação IA'
  description='Explore interativamente como implementamos soluções de IA em sua empresa, desde a análise inicial até a evolução contínua'
  className='mb-16'
/>
```

### Seção Integração

```tsx
<AnimatedSectionHeader
  badge='INTEGRAÇÃO'
  title='Conecte e Integre'
  description='Nossa arquitetura permite conexões seamless entre diferentes sistemas e APIs.'
/>
```

### Seção Três Cards

```tsx
<AnimatedSectionHeader
  badge='RECURSOS'
  title='Nossos Recursos Principais'
  description='Descubra como nossa plataforma pode transformar seu fluxo de trabalho'
  className='mb-16'
/>
```

### Seção Depoimentos

```tsx
<AnimatedSectionHeader
  badge='DEPOIMENTOS'
  title='O que nossos clientes dizem'
  description='Descubra como nossa plataforma está transformando negócios ao redor do mundo'
/>
```

### Seção Ferramentas

```tsx
<AnimatedSectionHeader
  badge='FERRAMENTAS'
  title='Integração Total'
  description='Conecte-se perfeitamente com as ferramentas que você já usa e ama no seu dia a dia.'
  className='mb-16'
/>
```

### Seção FAQ

```tsx
<AnimatedSectionHeader
  badge="FAQ'S"
  title='Frequently Asked Questions'
  description='Find quick answers to the most common support questions'
  className='mb-16'
/>
```

### Seção Process

```tsx
<AnimatedSectionHeader
  badge='PROCESS'
  title='Our Simple & Smart Process'
  description='Everything you need to collaborate, create, and scale, all in one place.'
  className='mb-16'
/>
```

### Sem badge

```tsx
<AnimatedSectionHeader
  title='Nossos Serviços'
  description='Soluções completas para sua empresa crescer no mercado digital'
/>
```

### Sem linha animada

```tsx
<AnimatedSectionHeader
  title='Contato'
  description='Entre em contato conosco'
  showLine={false}
/>
```

### Com classes customizadas

```tsx
<AnimatedSectionHeader
  badge='SOBRE'
  title='Nossa História'
  description='Conheça nossa jornada'
  className='mb-32'
/>
```

## Timing da Animação

1. **0ms**: Badge aparece (fade-in 1s)
2. **200ms**: Título começa a aparecer (fade-in 1s)
3. **500ms**: Descrição começa a aparecer (fade-in 1s)
4. **700ms**: Linha começa a "ligar" (duração 3s)

## Correções Implementadas

- **useRef**: Usa referência direta ao elemento em vez de querySelector
- **Delays escalonados**: Badge (0ms), Título (200ms), Descrição (500ms), Linha (700ms)
- **Threshold otimizado**: 0.1 para ativação mais responsiva
- **Remoção de timer**: Intersection Observer mais confiável

## Dependências

- React (hooks: useState, useEffect)
- RainbowButton component
- Tailwind CSS para estilização

## Onde está sendo usado

- Seção Resources (`hero-section.tsx`) - badge "RECURSOS"
- Seção Timeline IA (`hero-section.tsx`) - badge "JORNADA IA"
- Seção Integração (`hero-section.tsx`) - badge "INTEGRAÇÃO"
- Seção Três Cards (`three-cards-section.tsx`) - badge "RECURSOS"
- Seção Depoimentos (`testimonials-with-marquee.tsx`) - badge "DEPOIMENTOS"
- Seção Ferramentas (`hero-section.tsx`) - badge "FERRAMENTAS"
- Seção FAQ (`hero-section.tsx`) - badge "FAQ'S"
- Seção Process (`hero-section.tsx`) - badge "PROCESS"
- Seção Features (`features-8.tsx`) - badge "RECURSOS"
- Pode ser usado em qualquer seção que precise desse efeito

## Vantagens

- **Reutilizável**: Um componente para todas as seções
- **Consistente**: Mesmo efeito em todo o site
- **Performático**: Intersection Observer otimizado
- **Flexível**: Configurável via props
- **Manutenível**: Código centralizado em um lugar
