# GlowCard Template - Código Exato

## Componente GlowCard

O componente está em: `/src/components/ui/cards/spotlight-card.tsx`

## Como Aplicar em Outros Cards

### 1. Import do componente:

```tsx
import { GlowCard } from '@/components/ui/cards/spotlight-card'
```

### 2. Estrutura HTML/JSX:

```tsx
<GlowCard glowColor='blue' customSize={true} className='w-full h-auto relative'>
  {/* Subtle spotlight in corner */}
  <div className='absolute top-2 left-2 w-32 h-32 bg-blue-400/15 rounded-full blur-3xl pointer-events-none z-0'></div>

  {/* SEU CONTEÚDO AQUI - adicione relative z-10 na className */}
  <SeuComponente className='[suas-classes-existentes] relative z-10' />
</GlowCard>
```

### 3. Configurações do GlowCard utilizadas:

- `glowColor="blue"` - efeito de borda que segue o mouse
- `customSize={true}` - permite usar width/height customizado
- `className="w-full h-auto relative"` - responsivo e posicionamento

### 4. Configurações do Spotlight interno:

- `absolute top-2 left-2` - posição no canto superior esquerdo
- `w-32 h-32` - tamanho expandido
- `bg-blue-400/15` - cor azul sutil e transparente
- `blur-3xl` - blur intenso para efeito suave
- `pointer-events-none z-0` - não interfere na interação

### 5. Configurações do conteúdo interno:

- Adicionar `relative z-10` às classes existentes do seu componente
- Se o componente interno tiver background, adicionar `bg-transparent border-transparent` para não conflitar

## Exemplo Completo de Uso:

```tsx
<GlowCard glowColor='blue' customSize={true} className='w-full h-auto relative'>
  <div className='absolute top-2 left-2 w-32 h-32 bg-blue-400/15 rounded-full blur-3xl pointer-events-none z-0'></div>
  <MeuCard className='bg-transparent border-transparent relative z-10 [outras-classes]'>
    {/* conteúdo do card */}
  </MeuCard>
</GlowCard>
```

## Características do Efeito:

- ✅ Borda fina branca que brilha com o movimento do mouse
- ✅ Fundo transparente com leve tom azulado
- ✅ Efeito vidro com backdrop-blur
- ✅ Spotlight azul sutil no canto superior esquerdo
- ✅ Totalmente responsivo
- ✅ Não interfere no conteúdo interno
