'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  MessageSquare, 
  Settings, 
  TestTube, 
  CheckCircle, 
  XCircle,
  Phone,
  Bell,
  MessageCircle,
  Save,
  Smartphone
} from 'lucide-react';
import { 
  getWhatsAppSettings, 
  saveWhatsAppSettings, 
  testWhatsAppConnection, 
  sendTestMessage,
  WhatsAppSettings 
} from '@/lib/whatsapp';

export default function WhatsAppConfigPage() {
  const [settings, setSettings] = useState<WhatsAppSettings>({
    enabled: false,
    notificationNumber: '',
    customMessage: '',
    notifyOnNewLead: true,
    notifyOnBusinessLead: true,
    notifyOnSimpleLead: true,
  });

  const [loading, setLoading] = useState(false);
  const [testing, setTesting] = useState(false);
  const [connectionStatus, setConnectionStatus] = useState<'unknown' | 'connected' | 'error'>('unknown');
  const [statusMessage, setStatusMessage] = useState('');

  useEffect(() => {
    loadSettings();
    checkConnection();
  }, []);

  const loadSettings = () => {
    const currentSettings = getWhatsAppSettings();
    setSettings(currentSettings);
  };

  const handleSave = () => {
    setLoading(true);
    try {
      saveWhatsAppSettings(settings);
      setStatusMessage('Configurações salvas com sucesso!');
      setTimeout(() => setStatusMessage(''), 3000);
    } catch (error) {
      setStatusMessage('Erro ao salvar configurações');
    } finally {
      setLoading(false);
    }
  };

  const checkConnection = async () => {
    try {
      const result = await testWhatsAppConnection();
      setConnectionStatus(result.success ? 'connected' : 'error');
      if (!result.success) {
        setStatusMessage(result.message);
      }
    } catch (error) {
      setConnectionStatus('error');
      setStatusMessage('Erro ao verificar conexão');
    }
  };

  const handleTestMessage = async () => {
    if (!settings.notificationNumber) {
      setStatusMessage('Configure um número de telefone primeiro');
      return;
    }

    setTesting(true);
    try {
      const result = await sendTestMessage(settings.notificationNumber);
      setStatusMessage(result.message);
    } catch (error) {
      setStatusMessage('Erro ao enviar mensagem de teste');
    } finally {
      setTesting(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-3">
            <MessageSquare className="h-8 w-8 text-green-500" />
            Configurações WhatsApp
          </h1>
          <p className="text-zinc-400 mt-1">
            Configure notificações automáticas para novos leads
          </p>
        </div>
        
        <div className="flex items-center gap-2">
          {connectionStatus === 'connected' && (
            <div className="flex items-center gap-2 text-green-400 text-sm">
              <CheckCircle className="h-4 w-4" />
              Conectado
            </div>
          )}
          {connectionStatus === 'error' && (
            <div className="flex items-center gap-2 text-red-400 text-sm">
              <XCircle className="h-4 w-4" />
              Desconectado
            </div>
          )}
        </div>
      </div>

      {/* Status Message */}
      {statusMessage && (
        <div className={`p-4 rounded-lg ${
          statusMessage.includes('sucesso') || statusMessage.includes('enviada') 
            ? 'bg-green-500/10 border border-green-500/20 text-green-400' 
            : 'bg-red-500/10 border border-red-500/20 text-red-400'
        }`}>
          {statusMessage}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Configurações Básicas */}
        <Card className="admin-card-dark">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <Settings className="h-5 w-5" />
              Configurações Básicas
            </CardTitle>
            <CardDescription>
              Configure as opções principais do WhatsApp
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Habilitar WhatsApp */}
            <div className="flex items-center justify-between">
              <div>
                <label className="text-sm font-medium text-zinc-300">
                  Habilitar Notificações WhatsApp
                </label>
                <p className="text-xs text-zinc-500">
                  Ativar/desativar todas as notificações
                </p>
              </div>
              <button
                onClick={() => setSettings(prev => ({ ...prev, enabled: !prev.enabled }))}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  settings.enabled ? 'bg-green-600' : 'bg-zinc-600'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    settings.enabled ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>

            {/* Número de Telefone */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-zinc-300">
                Número para Notificações
              </label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-zinc-500" />
                <input
                  type="tel"
                  value={settings.notificationNumber}
                  onChange={(e) => setSettings(prev => ({ ...prev, notificationNumber: e.target.value }))}
                  placeholder="(11) 99999-9999"
                  className="admin-input-dark w-full pl-10"
                />
              </div>
              <p className="text-xs text-zinc-500">
                Número que receberá as notificações (com DDD)
              </p>
            </div>

            {/* Tipos de Notificação */}
            <div className="space-y-3">
              <label className="text-sm font-medium text-zinc-300">
                Tipos de Lead para Notificar
              </label>
              
              <div className="space-y-2">
                <label className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    checked={settings.notifyOnBusinessLead}
                    onChange={(e) => setSettings(prev => ({ ...prev, notifyOnBusinessLead: e.target.checked }))}
                    className="rounded border-zinc-600 bg-zinc-700 text-green-600 focus:ring-green-500"
                  />
                  <span className="text-sm text-zinc-300">Leads de Negócios</span>
                </label>
                
                <label className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    checked={settings.notifyOnSimpleLead}
                    onChange={(e) => setSettings(prev => ({ ...prev, notifyOnSimpleLead: e.target.checked }))}
                    className="rounded border-zinc-600 bg-zinc-700 text-green-600 focus:ring-green-500"
                  />
                  <span className="text-sm text-zinc-300">Leads Simples</span>
                </label>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Mensagem Personalizada */}
        <Card className="admin-card-dark">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <MessageCircle className="h-5 w-5" />
              Mensagem Personalizada
            </CardTitle>
            <CardDescription>
              Customize a mensagem de notificação (opcional)
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-zinc-300">
                Template da Mensagem
              </label>
              <textarea
                value={settings.customMessage || ''}
                onChange={(e) => setSettings(prev => ({ ...prev, customMessage: e.target.value }))}
                placeholder="Deixe vazio para usar a mensagem padrão..."
                rows={6}
                className="admin-input-dark w-full resize-none"
              />
              <div className="text-xs text-zinc-500 space-y-1">
                <p>Variáveis disponíveis:</p>
                <div className="grid grid-cols-2 gap-1 text-zinc-600">
                  <span>• {'{nome}'} - Nome do lead</span>
                  <span>• {'{email}'} - Email</span>
                  <span>• {'{telefone}'} - Telefone</span>
                  <span>• {'{empresa}'} - Empresa</span>
                  <span>• {'{data}'} - Data/hora</span>
                  <span>• {'{tipo}'} - Tipo do lead</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Instruções de Configuração */}
      <Card className="admin-card-dark">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <Smartphone className="h-5 w-5" />
            Como Configurar a Evolution API
          </CardTitle>
          <CardDescription>
            Siga estas instruções para configurar o WhatsApp
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4 text-sm text-zinc-300">
            <div className="bg-zinc-800 p-4 rounded-lg">
              <h4 className="font-medium text-white mb-2">1. Instalar Evolution API</h4>
              <p className="text-zinc-400 mb-2">Execute os comandos no terminal:</p>
              <div className="bg-black p-3 rounded font-mono text-green-400 text-xs">
                git clone https://github.com/EvolutionAPI/evolution-api.git<br/>
                cd evolution-api<br/>
                npm install<br/>
                npm run start:prod
              </div>
            </div>

            <div className="bg-zinc-800 p-4 rounded-lg">
              <h4 className="font-medium text-white mb-2">2. Configurar Variáveis de Ambiente</h4>
              <p className="text-zinc-400 mb-2">Adicione no arquivo .env.local:</p>
              <div className="bg-black p-3 rounded font-mono text-green-400 text-xs">
                EVOLUTION_API_URL=http://localhost:8080<br/>
                EVOLUTION_API_KEY=sua_api_key_aqui<br/>
                WHATSAPP_INSTANCE_NAME=lumiti_instance
              </div>
            </div>

            <div className="bg-zinc-800 p-4 rounded-lg">
              <h4 className="font-medium text-white mb-2">3. Conectar WhatsApp</h4>
              <p className="text-zinc-400">
                Acesse a interface da Evolution API e escaneie o QR Code com seu WhatsApp
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Ações */}
      <div className="flex gap-4">
        <Button
          onClick={handleSave}
          disabled={loading}
          className="bg-green-600 hover:bg-green-700 text-white"
        >
          <Save className="h-4 w-4 mr-2" />
          {loading ? 'Salvando...' : 'Salvar Configurações'}
        </Button>

        <Button
          onClick={handleTestMessage}
          disabled={testing || !settings.notificationNumber}
          variant="outline"
          className="border-zinc-600 text-zinc-300 hover:bg-zinc-800"
        >
          <TestTube className="h-4 w-4 mr-2" />
          {testing ? 'Enviando...' : 'Enviar Teste'}
        </Button>

        <Button
          onClick={checkConnection}
          variant="outline"
          className="border-zinc-600 text-zinc-300 hover:bg-zinc-800"
        >
          <Bell className="h-4 w-4 mr-2" />
          Verificar Conexão
        </Button>
      </div>
    </div>
  );
}
