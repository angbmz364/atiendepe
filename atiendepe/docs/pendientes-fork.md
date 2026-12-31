# Textos en portugués que solo se corrigen en el código

Están fijos en la imagen oficial 1.183.0. Se traducen en el fork, o en el proyecto original si aceptan el cambio.

## Visibles en pantalla

- `app/layout.tsx:103`: título de la pestaña en las páginas sin título propio.
- `app/onboarding/setup-ai/_form.tsx:102`: nombre sugerido "Atendente IA" (se puede editar en el formulario).
- `lib/mcp/tools/catalogo/funil.ts:129`: "Vincular outra pessoa ao negócio", en la configuración inicial de la IA.

## Errores del servidor sin traducción

Lista aproximada, sacada por búsqueda automática.

```text
app/api/v1/materiais/route.ts:210: [materiais] não consegui conferir os agentes
app/api/v1/materiais/[id]/route.ts:99: [materiais] alteração falhou
app/api/v1/products/feed/route.ts:364: [products/feed] sincronização em segundo plano falhou
app/api/v1/channels/sms/route.ts:172: [sms] a conexão não foi gravada
app/api/v1/channels/official/embedded-signup/route.ts:215: [meta.embedded] número registrado, mas o PIN do registro não foi guardado
app/api/v1/admin/tenants/_lista.ts:128: Não foi possível contar tenants
app/api/v1/admin/tenants/[id]/delete/route.ts:103: [admin.tenants.delete] exclusão interrompida depois do commit
app/api/v1/admin/tenants/[id]/delete/route.ts:115: [admin.tenants.delete] exclusão falhou
app/api/v1/admin/tenants/[id]/members/[userId]/email/route.ts:141: [admin.members.email] leitura das guardas falhou; e-mail NÃO trocado
app/api/v1/admin/tenants/[id]/members/[userId]/email/route.ts:177: [admin.members.email] leitura dos fusos falhou; e-mail NÃO trocado
app/api/v1/admin/tenants/[id]/members/[userId]/email/route.ts:215: [admin.members.email] aviso na Central falhou; e-mail NÃO trocado
app/api/v1/channel-sessions/[id]/route.ts:490: Uma conexão está em andamento. Aguarde e tente novamente.
app/api/v1/channel-sessions/[id]/reconnect/route.ts:279: [reconnect] falha ao salvar o estado da conexão
app/api/v1/channel-sessions/[id]/reconnect/route.ts:315: Uma conexão está em andamento. Aguarde e tente novamente.
app/api/v1/channel-sessions/[id]/negocio-da-conversa/route.ts:73: Informe ao menos uma opção da conexão.
app/api/v1/channel-sessions/[id]/historico/route.ts:67: [historico] leitura da sessão falhou
app/api/v1/webhooks/meta/[token]/route.ts:269: [meta.ingest] inbound não ingerido
app/api/v1/webhooks/meta/[token]/route.ts:289: [meta.ingest] reação não ingerida
app/api/v1/webhooks/meta/[token]/route.ts:307: [meta.ingest] eco do app não ingerido
app/api/v1/webhooks/meta/[token]/route.ts:357: [meta.ingest] contato do app não sincronizado
app/api/v1/webhooks/in/[token]/route.ts:157: [webhooks.in] não foi possível ler as etapas do funil do lead
app/api/v1/webhooks/in/[token]/route.ts:261: [webhooks.in] segredo da fonte não decifra — captação recusada até recadastrar a assinatura
app/api/v1/webhooks/in/[token]/route.ts:870: [webhooks.in] reenvio com dado novo não pôde atualizar o card
app/api/v1/webhooks/in/[token]/route.ts:1097: [webhooks.in] evento do Hotmart não pôde atualizar o card aberto
app/api/v1/webhooks/in/[token]/route.ts:1523: [webhooks.in] external_id do envio não pôde ser carimbado no card adotado
app/api/v1/webhooks/in/[token]/route.ts:1584: [webhooks.in] captação que reusa o card aberto não pôde atualizá-lo
app/api/v1/webhooks/meta-lead-ads/[token]/route.ts:281: [lead-ads] fonte do webhook não pôde ser lida
app/api/v1/webhooks/meta-lead-ads/[token]/route.ts:519: [lead-ads] fontes das páginas do aviso não puderam ser lidas
app/api/v1/webhooks/canal-da-instalacao/route.ts:59: [webhook-da-instalacao] busca da conexão falhou
app/api/v1/integrations/nuvemshop/callback/route.ts:192: [nuvemshop.callback] loja não liberada de outra organização
app/api/v1/integrations/nuvemshop/callback/route.ts:234: [nuvemshop.callback] carga inicial não enfileirada
app/api/v1/operacao/configuracao/route.ts:84: operacao/configuracao: gravação falhou
app/api/v1/operacao/relatorios/route.ts:89: operacao/relatorios: geração falhou
app/api/v1/lgpd/requests/[id]/atestado/route.ts:97: não foi possível assinar a URL
app/api/v1/webchat/sessao/route.ts:106: webchat: erro na rota pública de sessão
app/api/v1/webchat/mensagens/route.ts:146: webchat: INTERNAL_SECRET ausente; token de visitante não pode ser conferido
app/api/v1/webchat/mensagens/route.ts:265: webchat: INTERNAL_SECRET ausente; token de visitante não pode ser conferido
app/api/v1/webchat/eventos/route.ts:45: webchat: INTERNAL_SECRET ausente; token de visitante não pode ser conferido
app/api/v1/tabelas-de-valores/[id]/importar/route.ts:224: [tabela-de-valores] importação falhou
app/api/v1/profile/avatar/route.ts:216: [profile/avatar] gravação do avatar_url falhou
app/api/v1/profile/avatar/route.ts:272: [profile/avatar] remoção do avatar_url falhou
app/api/v1/hotelaria/entrada/[token]/route.ts:114: [hotelaria.entrada] o segredo da propriedade não decifrou
app/api/v1/hotelaria/entrada/[token]/route.ts:159: [hotelaria.entrada] a amostra não foi guardada
app/api/v1/hotelaria/entrada/[token]/route.ts:194: [hotelaria.entrada] a entrega falhou no meio da gravação
app/api/v1/hotelaria/configuracao/route.ts:56: [hotelaria.configuracao] leitura das configurações falhou
app/api/v1/hotelaria/configuracao/route.ts:59: organização não encontrada
app/api/v1/hotelaria/configuracao/route.ts:72: [hotelaria.configuracao] gravação falhou
app/api/v1/hotelaria/propriedades/route.ts:108: propriedade não gravada
app/api/v1/hotelaria/propriedades/route.ts:127: [hotelaria.propriedades] o funil do hotel não foi criado
app/api/v1/hotelaria/propriedades/[id]/route.ts:139: [hotelaria.propriedade] gravação falhou
app/api/v1/hotelaria/propriedades/[id]/jornada/route.ts:40: [hotelaria.jornada] criação falhou
app/api/v1/hotelaria/propriedades/[id]/funil/route.ts:152: [hotelaria.funil] gravação falhou
app/api/v1/hotelaria/propriedades/[id]/amostra/route.ts:54: [hotelaria.amostra] gravação falhou
app/api/v1/hotelaria/reservas/route.ts:140: [hotelaria.reservas] a reserva falhou no meio da gravação
app/api/v1/anuncios/meta/[org]/route.ts:101: [anuncios.meta.landing] leitura da organização falhou
app/api/v1/anuncios/google/[org]/route.ts:80: [anuncios.google.landing] leitura da organização falhou
app/api/v1/cron/catalog-feed-sync/route.ts:317: [catalog-feed-sync] não gravou a falha na fonte
app/api/v1/cron/catalog-feed-sync/route.ts:350: [catalog-feed-sync] aviso de falha repetida não abriu
app/api/v1/cron/recover-stuck-messages/route.ts:268: [recover-stuck-messages] envio sem desfecho não gravado
app/api/v1/cron/recover-stuck-messages/route.ts:314: [recover-stuck-messages] aviso de envio sem confirmação falhou
app/api/v1/cron/recover-stuck-messages/route.ts:415: O aviso não volta sozinho
app/api/v1/cron/agenda-reminder/route.ts:1076: [agenda-reminder] e-mail do lembrete não saiu
app/api/v1/cron/agenda-resumo-do-dia/route.ts:76: [agenda-resumo-do-dia] configurações não lidas
app/api/v1/cron/case-stale-watcher/route.ts:202: [case-stale-watcher] aviso não foi aberto
app/api/v1/cron/case-stale-watcher/route.ts:223: [case-stale-watcher] contador não subiu
app/api/v1/cron/case-stale-watcher/route.ts:410: [case-stale-watcher] cobrança da passagem não foi aberta
app/api/v1/cron/case-stale-watcher/route.ts:428: [case-stale-watcher] contador da passagem não subiu
app/api/v1/cron/relatorio-operacao-diario/route.ts:70: [relatorio-operacao-diario] organizações não lidas
app/api/v1/cron/relatorio-operacao-diario/route.ts:108: [relatorio-operacao-diario] relatórios existentes não lidos
app/api/v1/cron/relatorio-operacao-diario/route.ts:183: [relatorio-operacao-diario] geração falhou
app/api/v1/cron/contact-birthdays/route.ts:173: [contact-birthdays] consulta de organizações falhou
app/api/v1/cron/followup-sem-agente/route.ts:160: [followup-sem-agente] agentes da organização não puderam ser lidos
app/api/v1/cron/followup-sem-agente/route.ts:176: [followup-sem-agente] grafos publicados não puderam ser lidos
app/api/v1/cron/followup-sem-agente/route.ts:218: [followup-sem-agente] aviso não pôde ser fechado
app/api/v1/cron/followup-sem-agente/route.ts:249: [followup-sem-agente] aviso não foi aberto
app/api/v1/cron/amigo-sync/route.ts:49: [amigo-sync] leitura das conexões falhou
app/api/v1/cron/agenda-google-push/route.ts:56: Não foi possível ler a pendência Google.
app/api/v1/cron/agenda-expira-pendentes/route.ts:116: [agenda-expira-pendentes] cursor não avançou
app/api/v1/cron/agenda-expira-pendentes/route.ts:126: [agenda-expira-pendentes] configurações não lidas
app/api/v1/cron/canal-mudo-watcher/route.ts:357: [canal-mudo-watcher] leitura das conexões falhou
app/api/v1/cron/handoff-devolucao/route.ts:365: [handoff-devolucao] devolução falhou
app/api/v1/cron/rodizio-devolucao/route.ts:345: [rodizio-devolucao] devolução ao rodízio falhou
app/api/v1/cron/data-retention/route.ts:1460: [data-retention] retomada de anonimização falhou
app/api/v1/cron/media-retention/route.ts:60: [media-retention] a função falhou
app/api/v1/cron/agenda-google-sync/route.ts:94: Não foi possível ler as conexões Google.
app/api/v1/cron/mensagens-agendadas/route.ts:351: [mensagens-agendadas] ocorrência não gravada no histórico
app/api/v1/cobranca/assinatura/cancelar/route.ts:78: cobranca: cancelamento feito no provedor mas não gravado
app/api/v1/notifications/push/route.ts:291: notifications.push: consulta ao banco falhou na renovação
app/api/v1/proposals/[id]/send/route.ts:170: linha não encontrada
app/api/v1/ai/cases/[id]/chat/route.ts:203: [conversa-do-caso] não consegui resolver a visibilidade
app/api/v1/ai/cases/[id]/chat/route.ts:632: [conversa-do-caso] o modelo não respondeu
app/api/v1/ai/jev/route.ts:686: `tarefa` e `estado` vão juntos
app/api/v1/ai/jev/route.ts:689: informe `modo` ou `tarefa`, não os dois
app/api/v1/ai/credentials/[id]/revalidate/route.ts:158: [ai.credentials] decifragem falhou durante a revalidação
app/api/v1/ai/agents/[id]/publish/route.ts:94: [ai_agents/publish] a leitura da versão não concluiu
app/api/v1/ai/skills/[name]/route.ts:210: ai.skills.put: falha ao ler a versão atual
app/api/v1/ai/skills/[name]/route.ts:280: ai.skills.put: falha ao gravar a versão
app/api/v1/ai/knowledge/sources/route.ts:209: [ai-knowledge-sources] validação do agente falhou:
app/api/v1/ai/knowledge/sources/upload/route.ts:119: [conhecimento-upload] validação do agente falhou:
app/api/v1/ai/knowledge/sources/upload/route.ts:194: [conhecimento-upload] extração falhou:
app/api/v1/ai/knowledge/provedor/route.ts:177: [ai-knowledge-provedor] troca feita, fila de reindexação não saiu
app/api/v1/ai/knowledge/busca/route.ts:292: [ai-knowledge-busca] telemetria não gravada:
app/api/v1/ai/followups/enrollments/bulk/route.ts:91: Informe lead_ids OU contact_ids, não os dois.
app/api/v1/ai/followups/enrollments/bulk/route.ts:156: [followups/bulk] o lote não concluiu
app/api/v1/ai/followups/enrollments/bulk/route.ts:280: [followups/bulk] o lote não concluiu
app/api/v1/team/users/route.ts:244: team.users: vínculo falhou e a conta não pôde ser removida
app/api/v1/voice/sessions/pair/route.ts:341: wacalls: sessão criada sem registro não pôde ser desfeita
app/api/v1/voice/opt-in/route.ts:199: wacalls: desligar a feature não conseguiu desparear
app/api/v1/agenda/aviso/route.ts:82: channel_session_id e telefone são obrigatórios sem o número do aviso de caso
app/api/v1/agenda/agendamentos/_handler.ts:1873: [agenda] gatilho de automação não foi emitido
app/api/v1/agenda/agendamentos/_handler.ts:2110: [agenda] a alteração falhou no banco
app/api/v1/agenda/agendamentos/route.ts:115: O título do compromisso não pode ficar vazio.
app/api/v1/system/agent/route.ts:365: [system/agent] não consegui despachar o agendamento vencido
app/api/v1/system/agent/route.ts:398: [system/agent] heartbeat não conseguiu achar o run pendente
app/api/v1/system/agent/route.ts:420: [system/agent] não consegui recusar o pedido de força sem suporte
app/api/v1/system/agent/route.ts:502: [system/agent] a volta automática não foi registrada
app/api/v1/system/agent/route.ts:572: [system/agent] aviso de janela perdida não foi enviado
app/api/v1/system/update/route.ts:320: [system/update] não consegui expirar o run travado
app/api/v1/system/update/schedule/route.ts:200: [system/update/schedule] gravação do agendamento falhou
app/api/v1/messages/_handler.ts:217: [messages.send] não consegui remover o eco do próprio envio
app/api/v1/messages/_handler.ts:236: [messages.send] não consegui remover o eco por sufixo
app/api/v1/messages/_handler.ts:1818: Este canal está desativado. Reative-o na Central de Conexões para voltar a enviar.
app/api/v1/messages/_handler.ts:2327: Não enviada: o contato tem horário marcado e o fluxo está configurado para não enviar.
app/api/v1/plataformas-de-anuncio/google/callback/route.ts:102: [plataformas-de-anuncio.google.callback] state não verificável
app/api/v1/reports/comercial/route.ts:227: não houve venda
app/api/v1/reports/painel-de-vendas/route.ts:132: não houve venda
app/api/v1/campaigns/route.ts:223: Não foi possível criar a campanha.
app/api/v1/campaigns/preview/route.ts:107: falha na operação
app/api/v1/imports/route.ts:110: Falha ao contar importações.
app/api/v1/leads/route.ts:112: leads.create: leitura do modo de visibilidade falhou; segue sem responsável padrão
app/api/v1/leads/[id]/checklist/aplicar/route.ts:90: [checklist/aplicar] aplicação do plano falhou
app/api/v1/leads/[id]/checklist/[tarefaId]/route.ts:102: [checklist/post] marcação falhou
app/api/v1/conversations/[id]/_handler.ts:616: [conversations.close] devolução ao automático falhou antes de fechar
app/api/v1/conversations/[id]/draft-reply/route.ts:89: [draft-reply] não foi possível gerar a sugestão
app/api/v1/message-templates/[id]/midias/route.ts:260: [message-templates/midias] gravação não confirmada
app/api/v1/marca/logo/route.ts:118: O ícone da aba é da instalação, não de uma organização.
app/api/v1/marca/logo/route.ts:183: Só quem administra a instalação pode trocar o logo do sistema.
app/api/v1/marca/logo/route.ts:222: Confirme o segundo fator nesta sessão para trocar o logo.
app/api/v1/marca/logo/route.ts:277: [marca/logo] gravação da instalação falhou
app/api/v1/marca/logo/route.ts:320: [marca/logo] gravação da organização falhou
app/api/v1/ads/meta/campaigns/route.ts:47: o início do período não pode ser depois do fim
app/api/mcp/route.ts:91: [mcp] a validação do acesso falhou
```
