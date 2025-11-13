# Sistema Administrativo Lumiti

## Visão Geral

O sistema administrativo foi criado para gerenciar contatos recebidos através do formulário do site e configurar meta tags para sistemas de tracking.

## Funcionalidades

### 🔐 Autenticação

- Login seguro com credenciais
- Sessão protegida com NextAuth
- Redirecionamento automático para login

### 📊 Dashboard

- Estatísticas de contatos (total, hoje, semana, mês)
- Ações rápidas para principais funcionalidades
- Informações do sistema

### 📝 Gerenciamento de Formulários

- Visualização de todos os contatos recebidos
- Detalhes completos (nome, email, telefone, mensagem, data)
- Exclusão de contatos
- Ordenação por data (mais recentes primeiro)

### ⚙️ Configurações

- **Configurações Gerais:**
  - Título do site
  - Descrição do site
- **Meta Tags e Scripts:**
  - Adicionar meta tags personalizadas
  - Inserir scripts de tracking (Google Analytics, Facebook Pixel, etc.)
  - Ativar/desativar tags individualmente
  - Suporte para meta tags e scripts JavaScript

## Como Acessar

### 1. Fazer Login

- Acesse: `http://localhost:3000/admin/login`
- **Usuário:** `admin`
- **Senha:** `admin123`

### 2. Navegar pelo Sistema

- **Dashboard:** `/admin` - Visão geral e estatísticas
- **Formulários:** `/admin/forms` - Gerenciar contatos recebidos
- **Configurações:** `/admin/settings` - Configurar site e tracking

## Como Usar

### Testar o Formulário de Contato

1. Acesse: `http://localhost:3000/contato`
2. Preencha e envie o formulário
3. Vá para `/admin/forms` para ver o contato recebido

### Configurar Meta Tags de Tracking

#### Google Analytics

1. Vá em **Configurações** → **Meta Tags e Scripts**
2. Selecione **Script** como tipo
3. **Descrição:** "Google Analytics"
4. **Código:**

```html
<script
  async
  src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"
></script>
<script>
  window.dataLayer = window.dataLayer || []
  function gtag() {
    dataLayer.push(arguments)
  }
  gtag('js', new Date())
  gtag('config', 'GA_MEASUREMENT_ID')
</script>
```

#### Facebook Pixel

1. Selecione **Script** como tipo
2. **Descrição:** "Facebook Pixel"
3. **Código:**

```html
<script>
  !(function (f, b, e, v, n, t, s) {
    if (f.fbq) return
    n = f.fbq = function () {
      n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments)
    }
    if (!f._fbq) f._fbq = n
    n.push = n
    n.loaded = !0
    n.version = '2.0'
    n.queue = []
    t = b.createElement(e)
    t.async = !0
    t.src = v
    s = b.getElementsByTagName(e)[0]
    s.parentNode.insertBefore(t, s)
  })(
    window,
    document,
    'script',
    'https://connect.facebook.net/en_US/fbevents.js'
  )
  fbq('init', 'YOUR_PIXEL_ID')
  fbq('track', 'PageView')
</script>
```

#### Meta Tags SEO

1. Selecione **Meta Tag** como tipo
2. Exemplos:
   - **Nome:** `google-site-verification` **Conteúdo:** `seu-codigo-de-verificacao`
   - **Nome:** `og:title` **Conteúdo:** `Título para redes sociais`
   - **Nome:** `twitter:card` **Conteúdo:** `summary_large_image`

## Estrutura de Arquivos

```
src/
├── app/
│   ├── admin/
│   │   ├── layout.tsx          # Layout do admin
│   │   ├── page.tsx            # Dashboard
│   │   ├── login/
│   │   │   └── page.tsx        # Página de login
│   │   ├── forms/
│   │   │   └── page.tsx        # Gerenciar formulários
│   │   └── settings/
│   │       └── page.tsx        # Configurações
│   ├── api/
│   │   ├── auth/
│   │   │   └── [...nextauth]/
│   │   │       └── route.ts    # NextAuth API
│   │   ├── contact/
│   │   │   └── route.ts        # API de contatos
│   │   └── admin/
│   │       └── settings/
│   │           └── route.ts    # API de configurações
│   └── contato/
│       └── page.tsx            # Página de contato pública
├── components/
│   ├── admin/
│   │   ├── admin-sidebar.tsx   # Menu lateral
│   │   └── admin-header.tsx    # Cabeçalho
│   ├── ui/                     # Componentes UI
│   ├── contact-form.tsx        # Formulário de contato
│   ├── dynamic-meta-tags.tsx   # Meta tags dinâmicas
│   └── providers.tsx           # Providers do NextAuth
├── lib/
│   ├── auth.ts                 # Configuração NextAuth
│   ├── storage.ts              # Sistema de armazenamento
│   └── utils.ts                # Utilitários
└── types/
    └── next-auth.d.ts          # Tipos do NextAuth
```

## Armazenamento de Dados

Atualmente o sistema usa **localStorage** para simplicidade. Os dados são armazenados em:

- **Contatos:** `lumiti_contacts`
- **Configurações:** `lumiti_admin_settings`

### Migração para Banco de Dados

Para produção, recomenda-se migrar para um banco de dados. As funções em `src/lib/storage.ts` podem ser facilmente adaptadas para usar:

- **PostgreSQL** com Prisma
- **MongoDB** com Mongoose
- **MySQL** com Sequelize
- **Supabase** ou **Firebase**

## Segurança

### Produção

- Altere as credenciais de admin
- Use variáveis de ambiente para senhas
- Configure HTTPS
- Implemente rate limiting
- Use banco de dados seguro

### Variáveis de Ambiente

```env
NEXTAUTH_URL=https://seudominio.com
NEXTAUTH_SECRET=sua-chave-secreta-muito-forte
```

## Próximos Passos

1. **Banco de Dados:** Migrar localStorage para banco
2. **Múltiplos Usuários:** Sistema de usuários completo
3. **Notificações:** Email quando receber contato
4. **Backup:** Sistema de backup automático
5. **Analytics:** Dashboard com gráficos
6. **API Externa:** Integração com CRM

## Suporte

Para dúvidas ou problemas:

1. Verifique os logs do console
2. Confirme se as dependências estão instaladas
3. Verifique as variáveis de ambiente
4. Teste em modo de desenvolvimento primeiro
