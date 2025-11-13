# 📱 Configuração WhatsApp - Sistema Lumiti

Este guia explica como configurar notificações automáticas no WhatsApp quando novos leads preencherem formulários no site.

## 🚀 Visão Geral

O sistema usa a **Evolution API** (API não oficial gratuita) para enviar mensagens WhatsApp automaticamente quando:

- Um novo lead preenche o formulário de contato
- Um lead de negócios é criado
- Qualquer tipo de formulário é submetido

## 📋 Pré-requisitos

- Node.js instalado
- WhatsApp instalado no celular
- Acesso ao painel admin do Lumiti

## 🛠️ Instalação da Evolution API

### 1. Clonar e Instalar

```bash
# Clonar o repositório
git clone https://github.com/EvolutionAPI/evolution-api.git
cd evolution-api

# Instalar dependências
npm install

# Iniciar a API
npm run start:prod
```

### 2. Configurar Variáveis de Ambiente

Crie ou edite o arquivo `.env.local` no projeto Lumiti:

```bash
# Configurações do WhatsApp
EVOLUTION_API_URL=http://localhost:8080
EVOLUTION_API_KEY=sua_api_key_aqui
WHATSAPP_INSTANCE_NAME=lumiti_instance
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

### 3. Criar Instância no WhatsApp

1. Acesse `http://localhost:8080` (interface da Evolution API)
2. Crie uma nova instância com o nome `lumiti_instance`
3. Escaneie o QR Code com seu WhatsApp
4. Aguarde a conexão ser estabelecida

## ⚙️ Configuração no Admin

### 1. Acessar Configurações

1. Faça login no admin: `/admin/login`
2. Vá para **WhatsApp** no menu lateral
3. Configure as opções:

### 2. Configurações Básicas

- **Habilitar Notificações**: Ativar/desativar o sistema
- **Número para Notificações**: Seu número WhatsApp (com DDD)
- **Tipos de Lead**: Escolher quais tipos notificar

### 3. Mensagem Personalizada (Opcional)

Você pode criar uma mensagem customizada usando variáveis:

```
🚨 *NOVO LEAD RECEBIDO!*

👤 *Nome:* {nome}
📧 *Email:* {email}
📱 *Telefone:* {telefone}
🏢 *Empresa:* {empresa}
⏰ *Data:* {data}

Acesse o admin para responder!
```

**Variáveis disponíveis:**

- `{nome}` - Nome do lead
- `{email}` - Email do lead
- `{telefone}` - Telefone do lead
- `{empresa}` - Empresa do lead
- `{data}` - Data e hora
- `{tipo}` - Tipo do lead (Negócios/Simples)

## 🧪 Testando o Sistema

### 1. Teste de Conexão

No painel admin, clique em **"Verificar Conexão"** para testar se a Evolution API está funcionando.

### 2. Teste de Mensagem

1. Configure seu número de telefone
2. Clique em **"Enviar Teste"**
3. Você deve receber uma mensagem de teste no WhatsApp

### 3. Teste Completo

1. Preencha o formulário de contato no site
2. Verifique se recebeu a notificação no WhatsApp
3. Confirme se o lead apareceu no admin

## 🔧 Alternativas de API

Se preferir outras soluções:

### 1. Twilio WhatsApp API

```bash
# Configuração para Twilio
TWILIO_ACCOUNT_SID=seu_account_sid
TWILIO_AUTH_TOKEN=seu_auth_token
TWILIO_WHATSAPP_NUMBER=whatsapp:+14155238886
```

### 2. WhatsApp Business API Oficial

```bash
# Configuração oficial
WHATSAPP_BUSINESS_API_URL=https://graph.facebook.com/v17.0
WHATSAPP_ACCESS_TOKEN=seu_access_token
WHATSAPP_PHONE_NUMBER_ID=seu_phone_number_id
```

### 3. Baileys (Biblioteca Node.js)

```bash
# Sem configurações externas necessárias
# Conecta diretamente via QR Code
```

## 🐛 Solução de Problemas

### Erro: "Configurações não encontradas"

- Verifique se o arquivo `.env.local` existe
- Confirme se as variáveis estão corretas
- Reinicie o servidor Next.js

### Erro: "Erro ao conectar com Evolution API"

- Verifique se a Evolution API está rodando
- Confirme a URL e porta (padrão: 8080)
- Teste acessando `http://localhost:8080` no navegador

### Erro: "Instância não encontrada"

- Crie uma nova instância na Evolution API
- Use exatamente o mesmo nome configurado no `.env.local`
- Reconecte o WhatsApp escaneando o QR Code

### Mensagens não chegam

- Verifique se o número está no formato correto: `(11) 99999-9999`
- Confirme se o WhatsApp está conectado na Evolution API
- Teste enviando uma mensagem manual pela interface da API

## 📊 Monitoramento

### Logs do Sistema

```bash
# Ver logs do Next.js
npm run dev

# Ver logs da Evolution API
# Verifique o terminal onde a API está rodando
```

### Status da Conexão

- Verde: WhatsApp conectado e funcionando
- Vermelho: Problema de conexão
- Amarelo: Configuração incompleta

## 🔒 Segurança

- Mantenha a API Key em segredo
- Use HTTPS em produção
- Configure firewall para proteger a Evolution API
- Monitore logs para detectar uso indevido

## 📞 Suporte

Se precisar de ajuda:

1. Verifique os logs do console
2. Teste a conexão no painel admin
3. Consulte a documentação da Evolution API
4. Entre em contato com o suporte técnico

---

✅ **Sistema configurado com sucesso!** Agora você receberá notificações automáticas no WhatsApp sempre que novos leads chegarem ao sistema.
