# Deploy no Vercel

## Passos para Deploy Automático

### 1. Conectar ao Vercel

1. Acesse [vercel.com](https://vercel.com)
2. Faça login com sua conta GitHub
3. Clique em "New Project"
4. Selecione o repositório `site-lumiti`
5. Configure as variáveis de ambiente (veja abaixo)

### 2. Variáveis de Ambiente no Vercel

Configure estas variáveis no painel do Vercel:

```bash
# Configurações do WhatsApp (Evolution API)
EVOLUTION_API_URL=https://sua-evolution-api.com
EVOLUTION_API_KEY=sua_api_key_aqui
WHATSAPP_INSTANCE_NAME=lumiti_instance

# URL do site em produção
NEXT_PUBLIC_SITE_URL=https://seu-dominio.vercel.app

# NextAuth Secret (gere um novo)
NEXTAUTH_SECRET=seu_secret_super_seguro_aqui
```

### 3. Configurações de Build

O Vercel detectará automaticamente que é um projeto Next.js e usará:

- **Build Command**: `npm run build`
- **Output Directory**: `.next`
- **Install Command**: `npm install`

### 4. Deploy Automático

Após a configuração inicial:

- Cada push para `main` fará deploy automático
- Pull requests criarão preview deployments
- O build leva cerca de 2-3 minutos

### 5. Domínio Personalizado (Opcional)

1. No painel do Vercel, vá em "Domains"
2. Adicione seu domínio personalizado
3. Configure os DNS conforme instruído

## Notas Importantes

- ✅ O projeto já está otimizado para produção
- ✅ Build passa sem erros críticos
- ⚠️ Configure as variáveis de ambiente antes do primeiro deploy
- ⚠️ Para WhatsApp funcionar, você precisa de uma Evolution API rodando

## Monitoramento

O Vercel fornece:

- Analytics de performance
- Logs de build e runtime
- Métricas de Core Web Vitals
