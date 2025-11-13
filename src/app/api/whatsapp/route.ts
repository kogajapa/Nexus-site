import { NextRequest, NextResponse } from 'next/server'

interface WhatsAppMessage {
  to: string
  message: string
  leadData?: any
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { to, message } = body as WhatsAppMessage

    if (!to || !message) {
      return NextResponse.json(
        { error: 'Número de destino e mensagem são obrigatórios' },
        { status: 400 }
      )
    }

    // Usando Evolution API (API não oficial gratuita)
    const evolutionApiUrl = process.env.EVOLUTION_API_URL
    const evolutionApiKey = process.env.EVOLUTION_API_KEY
    const instanceName = process.env.WHATSAPP_INSTANCE_NAME

    if (!evolutionApiUrl || !evolutionApiKey || !instanceName) {
      // Simular envio para desenvolvimento

      return NextResponse.json({
        success: true,
        message:
          'Notificação WhatsApp simulada com sucesso! Configure as variáveis de ambiente para envio real.',
        simulated: true,
      })
    }

    // Limpar e formatar número
    const cleanNumber = to.replace(/\D/g, '')
    const formattedNumber = cleanNumber.startsWith('55')
      ? cleanNumber
      : `55${cleanNumber}`

    // Enviar via Evolution API
    const whatsappResponse = await fetch(
      `${evolutionApiUrl}/message/sendText/${instanceName}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          apikey: evolutionApiKey,
        },
        body: JSON.stringify({
          number: formattedNumber,
          text: message,
        }),
      }
    )

    if (!whatsappResponse.ok) {
      const errorData = await whatsappResponse.text()
      console.error('❌ Erro ao enviar WhatsApp:', errorData)

      return NextResponse.json(
        {
          error: 'Erro ao enviar mensagem WhatsApp',
          details: errorData,
          tip: 'Verifique se a Evolution API está rodando e se a instância está conectada',
        },
        { status: 500 }
      )
    }

    const result = await whatsappResponse.json()

    return NextResponse.json({
      success: true,
      message: 'Notificação WhatsApp enviada com sucesso!',
      whatsappResponse: result,
    })
  } catch (error) {
    console.error('❌ Erro na API WhatsApp:', error)
    return NextResponse.json(
      {
        error: 'Erro interno do servidor',
        tip: 'Verifique se a Evolution API está configurada corretamente',
      },
      { status: 500 }
    )
  }
}

// Função para testar conexão com WhatsApp
export async function GET() {
  try {
    const evolutionApiUrl = process.env.EVOLUTION_API_URL
    const evolutionApiKey = process.env.EVOLUTION_API_KEY
    const instanceName = process.env.WHATSAPP_INSTANCE_NAME

    if (!evolutionApiUrl || !evolutionApiKey || !instanceName) {
      return NextResponse.json({
        status: 'not_configured',
        message: 'Variáveis de ambiente não configuradas',
        instructions: [
          'Adicione no .env.local:',
          'EVOLUTION_API_URL=http://localhost:8080',
          'EVOLUTION_API_KEY=sua_api_key',
          'WHATSAPP_INSTANCE_NAME=sua_instancia',
        ],
      })
    }

    // Testar conexão com a Evolution API
    const response = await fetch(`${evolutionApiUrl}/instance/fetchInstances`, {
      headers: {
        apikey: evolutionApiKey,
      },
    })

    if (response.ok) {
      const instances = await response.json()
      const myInstance = instances.find(
        (inst: any) => inst.instance.instanceName === instanceName
      )

      return NextResponse.json({
        status: 'connected',
        message: 'Evolution API conectada',
        instance: myInstance
          ? {
              name: myInstance.instance.instanceName,
              status: myInstance.instance.status,
            }
          : 'Instância não encontrada',
      })
    } else {
      return NextResponse.json({
        status: 'error',
        message: 'Erro ao conectar com Evolution API',
      })
    }
  } catch (error) {
    return NextResponse.json({
      status: 'error',
      message: 'Erro ao testar conexão',
      error: error instanceof Error ? error.message : 'Erro desconhecido',
    })
  }
}
