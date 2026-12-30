import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

/**
 * ============================================================================
 * 🤖 AGENTE DE CONTEÚDO DO BLOG — SOLBOTZ
 * 
 * Consultoria em Eficiência Operacional & Automação Inteligente
 * Agendado automaticamente toda Segunda e Quinta às 06h (fuso Japão) via GitHub Actions
 * ============================================================================
 */

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PROJECT_ROOT = path.resolve(__dirname, '..');
const BLOG_DIR = path.join(PROJECT_ROOT, 'src', 'content', 'blog');

// Banco de Temas Estratégicos da SolBotz
const bancoTemas = [
  {
    titulo: "Como Integrar WhatsApp e CRM com IA para Responder Clientes em Menos de 30 Segundos",
    descricao: "Descubra como empresas estão abandonando o atendimento manual e implementando agentes que qualificam leads e agendam reuniões em tempo real.",
    categoria: "Automação & IA",
    tags: ["WhatsApp", "CRM", "Atendimento", "Agentes IA", "Vendas"],
    secoes: [
      {
        subtitulo: "A matemática da velocidade no atendimento comercial",
        conteudo: "Estudos de conversão comprovam: responder um lead nos primeiros 5 minutos aumenta as chances de fechamento em até 7 vezes. Quando o tempo de resposta passa de 1 hora, mais de 60% dos potenciais compradores já fecharam com o concorrente mais rápido."
      },
      {
        subtitulo: "A arquitetura do Agente de Atendimento",
        conteudo: "Conectamos o WhatsApp corporativo via API oficial a um orquestrador (como n8n) integrado ao Supabase e ao CRM da empresa. O agente de IA analisa a mensagem, classifica o nível de prioridade, responde dúvidas frequentes e já disponibiliza o link da agenda do consultor."
      },
      {
        subtitulo: "Transição suave para o consultor humano",
        conteudo: "A inteligência artificial não substitui a conversa de fechamento do vendedor: ela elimina a triagem repetitiva. Quando o lead é qualificado, o agente notifica o time humano com o resumo estruturado de toda a conversa."
      }
    ]
  },
  {
    titulo: "Automação Financeira: Como Conciliar Pix, Boletos e Notas Fiscais Sem Erros Humanos",
    descricao: "Aprenda a eliminar horas semanais de digitação manual entre bancos, ERP e planilhas com pipelines automáticos de conciliação.",
    categoria: "Eficiência Operacional",
    tags: ["Financeiro", "Conciliação", "ERP", "Produtividade", "Redução de Custos"],
    secoes: [
      {
        subtitulo: "O custo invisível do retrabalho financeiro",
        conteudo: "Digitar comprovantes de pagamento e conciliar extratos manualmente consome mais de 20 horas por semana em médias empresas. Além do custo em horas da equipe, qualquer erro de digitação gera inconsistências fiscais e relatórios distorcidos."
      },
      {
        subtitulo: "Conexão direta de extratos e emissores de NF-e",
        conteudo: "Com rotinas de automação em tempo real, cada Pix recebido ou boleto compensado gera a baixa automática no sistema de gestão e dispara a emissão da nota fiscal eletrônica correspondente sem nenhuma intervenção humana."
      },
      {
        subtitulo: "Alertas inteligentes de inadimplência",
        conteudo: "Em vez de cobranças manuais constrangedoras, fluxos automatizados acompanham o vencimento e enviam lembretes elegantes com segunda via de boleto em um clique."
      }
    ]
  },
  {
    titulo: "IA no Atendimento ao Cliente: Como Resolver 70% dos Chamados Mantendo o Toque Humano",
    descricao: "Diga adeus aos chatbots de menu numérico engessados. Veja como agentes cognitivos compreendem a linguagem natural e resolvem problemas de verdade.",
    categoria: "Automação & IA",
    tags: ["Atendimento", "Suporte", "Satisfação", "Chatbots", "Helpdesk"],
    secoes: [
      {
        subtitulo: "Por que os chatbots antigos causavam tanta frustração",
        conteudo: "Menus do tipo 'Digite 1 para suporte' criavam filas e irritação. Agentes modernos usam processamento de linguagem natural avançado (LLMs) para entender gírias, erros de digitação e mensagens de áudio com máxima naturalidade."
      },
      {
        subtitulo: "Acesso a ferramentas e base de dados corporativa",
        conteudo: "O agente é treinado nas políticas reais da empresa e tem permissão para consultar o status de pedidos no banco de dados, gerar links de rastreio e emitir segundas vias na hora."
      },
      {
        subtitulo: "Alçadas claras de escalonamento",
        conteudo: "Caso o cliente demonstre insatisfação ou o caso envolva cancelamento/negociação sensível, o agente transfere imediatamente para um líder de suporte com todo o histórico já resumido."
      }
    ]
  },
  {
    titulo: "Auditoria de Processos: 5 Passos Para Identificar Onde Sua Empresa Está Perdendo Dinheiro",
    descricao: "Guia executivo para mapear gargalos operacionais ocultos, eliminar passos redundantes e proteger a margem de lucro da sua operação.",
    categoria: "Eficiência Operacional",
    tags: ["Auditoria", "Processos", "Gestão", "Redução de Custos"],
    secoes: [
      {
        subtitulo: "1. Mapeamento dos fluxos ponta a ponta",
        conteudo: "Desenhe como a informação viaja desde a entrada do cliente até a entrega do serviço. Identifique onde os dados precisam ser redigitados em outro sistema."
      },
      {
        subtitulo: "2. Medição do tempo de espera e gargalos",
        conteudo: "Descubra quanto tempo um pedido fica parado esperando aprovação manual de um gestor ou resposta de um setor dependente."
      },
      {
        subtitulo: "3. Priorização por impacto financeiro",
        conteudo: "Foque primeiro em automatizar tarefas diárias de alto volume que liberam tempo imediato das pessoas mais caras e estratégicas da sua folha."
      }
    ]
  },
  {
    titulo: "Contratar ou Automatizar? O Guia Executivo de ROI para Decisões Operacionais em 2026",
    descricao: "Como calcular com precisão o retorno sobre o investimento antes de abrir novas vagas na sua equipe operacional.",
    categoria: "Cases & Estratégia",
    tags: ["ROI", "Estratégia", "Folha de Pagamento", "Gestão Financeira"],
    secoes: [
      {
        subtitulo: "A matemática da folha de pagamento vs infraestrutura digital",
        conteudo: "Cada nova contratação traz encargos, benefícios, equipamentos e meses de treinamento. Já um fluxo de automação custa uma fração mensal fixa e escala instantaneamente se a demanda triplicar."
      },
      {
        subtitulo: "Quando contratar é indispensável",
        conteudo: "Contrate pessoas para papéis de estratégia, inovação, vendas complexas e relacionamento. Automatize todo o restante que for padronizável e repetitivo."
      },
      {
        subtitulo: "Garantindo estabilidade na escala",
        conteudo: "Uma infraestrutura sólida permite que sua empresa dobre de tamanho mantendo a equipe enxuta, motivada e com remunerações acima da média de mercado."
      }
    ]
  },
  {
    titulo: "Dashboards em Tempo Real: Como Eliminar Planilhas Perdidas e Tomar Decisões com Dados Reais",
    descricao: "Abandone reuniões baseadas em achismos e relatórios defasados. Conheça a arquitetura para monitorar KPIs operacionais minuto a minuto.",
    categoria: "Eficiência Operacional",
    tags: ["Dashboards", "Supabase", "Dados", "BI", "Métricas"],
    secoes: [
      {
        subtitulo: "O perigo de liderar olhando pelo retrovisor",
        conteudo: "Esperar o fechamento do mês para descobrir que a margem caiu ou que um setor acumulou atrasos impede a tomada de ação corretiva a tempo."
      },
      {
        subtitulo: "Centralização em PostgreSQL e Supabase",
        conteudo: "Com um banco de dados centralizado recebendo eventos em tempo real, painéis executivos mostram faturamento diário, chamados abertos e velocidade da equipe instantaneamente."
      },
      {
        subtitulo: "Alertas automáticos proativos",
        conteudo: "Configure alertas no Slack ou WhatsApp quando um indicador chave desviar da meta, permitindo agir antes que o problema chegue ao cliente."
      }
    ]
  },
  {
    titulo: "n8n Auto-Hospedado vs Zapier e Make: Como Reduzir em 90% a Fatura de Integrações",
    descricao: "Entenda por que empresas em expansão estão migrando de ferramentas pagas por tarefa para o orquestrador n8n com custos previsíveis.",
    categoria: "Cases & Estratégia",
    tags: ["n8n", "Zapier", "Make", "Infraestrutura", "Redução de Custos"],
    secoes: [
      {
        subtitulo: "A armadilha da precificação punitiva por tarefas",
        conteudo: "Plataformas tradicionais cobram por cada execução simples. À medida que os fluxos ganham volume, as mensalidades viram verdadeiras faturas exorbitantes."
      },
      {
        subtitulo: "A liberdade e segurança do n8n",
        conteudo: "Com o n8n hospedado em servidores próprios ou gerenciados, o número de execuções é ilimitado com custo fixo e total privacidade dos dados corporativos."
      },
      {
        subtitulo: "Nós avançados de IA e código personalizado",
        conteudo: "Suporte nativo a conectores de LLMs, vetores semânticos e scripts em JavaScript/Python tornam o n8n o canivete suíço definitivo para engenharia operacional."
      }
    ]
  },
  {
    titulo: "Base de Conhecimento com IA (RAG): Como Responder Dúvidas Internas da Equipe em Segundos",
    descricao: "Transforme manuais, PDFs, políticas e procedimentos em um assistente corporativo que treina novos colaboradores e reduz interrupções.",
    categoria: "Automação & IA",
    tags: ["RAG", "Base de Conhecimento", "Treinamento", "Produtividade", "IA Corporativa"],
    secoes: [
      {
        subtitulo: "O custo oculto de perguntar tudo no grupo da empresa",
        conteudo: "Colaboradores perdem horas semanais procurando documentos no Drive ou interrompendo gestores com dúvidas operacionais já respondidas em manuais antigos."
      },
      {
        subtitulo: "Como funciona a arquitetura RAG na prática",
        conteudo: "Indexamos os documentos oficiais da empresa em um banco vetorial. Quando alguém faz uma pergunta no WhatsApp interno ou Slack, a IA consulta apenas os arquivos autorizados e responde com a fonte exata."
      },
      {
        subtitulo: "Onboarding de novos funcionários 3x mais rápido",
        conteudo: "Novos contratados ganham autonomia desde o primeiro dia, consultando processos comerciais, regras financeiras e padrões de atendimento com respostas imediatas."
      }
    ]
  },
  {
    titulo: "Onboarding Automático de Clientes: Do Contrato Assinado ao Kickoff Sem Retrabalho",
    descricao: "Veja como eliminar atrasos após o fechamento da venda criando pastas, acessos, faturas e boas-vindas de forma 100% automatizada.",
    categoria: "Eficiência Operacional",
    tags: ["Onboarding", "CRM", "Contratos", "Experiência do Cliente", "Automação"],
    secoes: [
      {
        subtitulo: "A primeira impressão define a retenção",
        conteudo: "Demorar dias para enviar o contrato, gerar a primeira cobrança e criar o ambiente do cliente gera insegurança logo após a compra e sobrecarrega o time de operações."
      },
      {
        subtitulo: "Gatilho único após o ganho no CRM",
        conteudo: "Assim que o vendedor move o card para 'Ganho', o fluxo gera o contrato para assinatura digital, cria o grupo ou canal de atendimento, cadastra o cliente no financeiro e agenda a reunião de kickoff."
      },
      {
        subtitulo: "Padronização com zero esquecimentos",
        conteudo: "Cada cliente recebe exatamente o mesmo padrão de excelência em minutos, liberando o time de sucesso do cliente para focar em estratégia e relacionamento."
      }
    ]
  },
  {
    titulo: "Cobrança Inteligente: Como Reduzir a Inadimplência com Réguas Automatizadas no WhatsApp",
    descricao: "Substitua planilhas de controle manual por lembretes educados, segunda via automática e conciliação em tempo real.",
    categoria: "Eficiência Operacional",
    tags: ["Inadimplência", "Cobrança", "Financeiro", "WhatsApp", "Fluxo de Caixa"],
    secoes: [
      {
        subtitulo: "Por que o atraso na cobrança vira perda de caixa",
        conteudo: "Grande parte da inadimplência em PMEs acontece por simples esquecimento ou dificuldade de encontrar o boleto, agravada pela falta de acompanhamento pontual do financeiro."
      },
      {
        subtitulo: "Régua preventiva e humanizada",
        conteudo: "Três dias antes do vencimento, o sistema envia um lembrete amigável com o código Pix copia e cola. No vencimento e após atrasos, mensagens escalonadas oferecem segunda via em um clique."
      },
      {
        subtitulo: "Baixa automática e pausa imediata",
        conteudo: "Assim que o pagamento compensa no banco, a automação interrompe qualquer nova cobrança no mesmo segundo, evitando constrangimentos com clientes adimplentes."
      }
    ]
  },
  {
    titulo: "Integração ERP e E-commerce em Tempo Real: Fim do Estoque Furado e Pedidos Redigitados",
    descricao: "Conecte loja virtual, marketplaces e sistema de gestão para evitar vendas sem estoque e acelerar a expedição.",
    categoria: "Cases & Estratégia",
    tags: ["ERP", "E-commerce", "Estoque", "Integrações", "Logística"],
    secoes: [
      {
        subtitulo: "O prejuízo de operar com planilhas entre canais",
        conteudo: "Quando o estoque não atualiza instantaneamente entre loja própria, marketplaces e loja física, a empresa vende itens indisponíveis e paga multas ou cancelamentos."
      },
      {
        subtitulo: "Sincronização orientada a eventos via webhooks",
        conteudo: "Em vez de sincronizações lentas de hora em hora, webhooks atualizam saldos de estoque e status de pedidos em segundos entre todos os canais conectados ao ERP."
      },
      {
        subtitulo: "Emissão de etiquetas e rastreio automático",
        conteudo: "Pedidos aprovados já disparam a geração da nota fiscal, etiqueta de envio e envio automático do código de rastreio para o cliente via WhatsApp."
      }
    ]
  },
  {
    titulo: "Propostas Comerciais e Contratos Automáticos: Feche Vendas Antes do Concorrente",
    descricao: "Como gerar propostas personalizadas em PDF e links de assinatura digital em menos de 1 minuto direto do seu CRM.",
    categoria: "Automação & IA",
    tags: ["Vendas", "Propostas", "Contratos", "CRM", "Conversão"],
    secoes: [
      {
        subtitulo: "Velocidade comercial como vantagem competitiva",
        conteudo: "O vendedor faz uma ótima reunião, mas leva dois dias para montar a proposta no Word e revisar valores. Nesse intervalo, o cliente esfria ou fecha com outro fornecedor."
      },
      {
        subtitulo: "Geração dinâmica a partir dos campos do negócio",
        conteudo: "Com um clique no CRM, os dados do cliente, escopo e tabela de preços preenchem automaticamente um template visual impecável em PDF, pronto para envio e assinatura eletrônica."
      },
      {
        subtitulo: "Follow-up automático baseado em visualização",
        conteudo: "Quando o cliente abre a proposta, o sistema registra o evento e alerta o vendedor no momento ideal para retomar o contato com contexto."
      }
    ]
  },
  {
    titulo: "IA na Análise de Reuniões e Ligações: Como Padronizar a Qualidade do Time Comercial",
    descricao: "Transforme gravações de calls em resumos estruturados no CRM, checklists de objeções e planos de ação automáticos.",
    categoria: "Automação & IA",
    tags: ["Vendas", "CRM", "Transcrição", "IA", "Gestão Comercial"],
    secoes: [
      {
        subtitulo: "O fim das anotações incompletas no CRM",
        conteudo: "Vendedores odeiam preencher campos longos após cada reunião. Como resultado, o histórico do CRM fica vazio e o gestor perde visibilidade do funil."
      },
      {
        subtitulo: "Transcrição e extração automática de dados",
        conteudo: "Após a call, uma IA transcreve o áudio, identifica dores do cliente, orçamento citado, próximos passos e preenche os campos do CRM automaticamente."
      },
      {
        subtitulo: "Coaching comercial baseado em evidências",
        conteudo: "Gestores passam a identificar padrões de objeções recorrentes e treinar a equipe com base em conversas reais, elevando a taxa de conversão."
      }
    ]
  },
  {
    titulo: "Agendamento Inteligente para Clínicas e Serviços: Reduza Faltas em Até 60% com IA",
    descricao: "Automatize confirmação de horários, reagendamentos e fila de espera pelo WhatsApp sem sobrecarregar a recepção.",
    categoria: "Cases & Estratégia",
    tags: ["Agendamento", "Clínicas", "Serviços", "WhatsApp", "No-Show"],
    secoes: [
      {
        subtitulo: "Cada horário vago é receita perdida para sempre",
        conteudo: "Em clínicas, consultórios e empresas de serviços, faltas sem aviso prévio deixam profissionais ociosos e reduzem drasticamente o faturamento mensal."
      },
      {
        subtitulo: "Confirmação conversacional e reagendamento instantâneo",
        conteudo: "Um agente no WhatsApp envia lembretes 24h antes. Se o cliente precisar remarcar, a própria IA consulta a agenda livre e oferece novos horários na hora."
      },
      {
        subtitulo: "Preenchimento automático da fila de espera",
        conteudo: "Quando ocorre um cancelamento, o sistema notifica automaticamente pacientes ou clientes que aguardavam encaixe, recuperando a receita daquele horário."
      }
    ]
  },
  {
    titulo: "LGPD e Segurança na Automação com IA: Como Proteger Dados Corporativos Sem Travar a Inovação",
    descricao: "Boas práticas essenciais de controle de acesso, anonimização e hospedagem segura ao implantar agentes de IA na sua empresa.",
    categoria: "Eficiência Operacional",
    tags: ["LGPD", "Segurança", "Governança", "IA", "Privacidade"],
    secoes: [
      {
        subtitulo: "O risco do uso informal de ferramentas gratuitas",
        conteudo: "Colar planilhas de clientes e contratos confidenciais em contas pessoais de IA expõe dados sensíveis e viola políticas básicas de conformidade."
      },
      {
        subtitulo: "APIs corporativas e menor privilégio",
        conteudo: "No ambiente corporativo, utilizamos APIs empresariais que não usam seus dados para treinar modelos públicos, aliadas a credenciais com permissões estritas por função."
      },
      {
        subtitulo: "Auditoria e rastreabilidade ponta a ponta",
        conteudo: "Todo fluxo automatizado mantém logs claros de quem acessou o quê e quando, garantindo conformidade com a LGPD e tranquilidade jurídica para a diretoria."
      }
    ]
  },
  {
    titulo: "Triagem Inteligente de Currículos e Agendamento no RH: Contrate Melhor em Metade do Tempo",
    descricao: "Como estruturar um funil automatizado de recrutamento que avalia aderência técnica e agenda entrevistas sem triagem manual.",
    categoria: "Eficiência Operacional",
    tags: ["RH", "Recrutamento", "Triagem", "IA", "Produtividade"],
    secoes: [
      {
        subtitulo: "Centenas de currículos e poucas horas disponíveis",
        conteudo: "Abrir uma vaga hoje gera dezenas ou centenas de currículos em PDF por e-mail e WhatsApp, consumindo dias da equipe de RH apenas na leitura inicial."
      },
      {
        subtitulo: "Extração estruturada e pontuação objetiva",
        conteudo: "A automação lê os currículos recebidos, extrai experiências-chave segundo os critérios definidos pelo gestor e organiza os candidatos em um ranking claro."
      },
      {
        subtitulo: "Comunicação respeitosa e ágil com candidatos",
        conteudo: "Candidatos aprovados recebem automaticamente o link para escolher o horário da entrevista, enquanto os demais recebem retorno educado sem ficarem no vácuo."
      }
    ]
  },
  {
    titulo: "Pós-Venda e Reativação de Clientes com IA: Como Aumentar a Recorrência Sem Aumentar Anúncios",
    descricao: "Use automações inteligentes para acompanhar satisfação, coletar NPS e reativar clientes inativos no momento certo.",
    categoria: "Cases & Estratégia",
    tags: ["Pós-Venda", "NPS", "Retenção", "Reativação", "LTV"],
    secoes: [
      {
        subtitulo: "Vender para quem já confia em você custa até 5x menos",
        conteudo: "Muitas empresas investem pesado em tráfego pago para atrair novos leads enquanto esquecem centenas de clientes antigos que poderiam comprar novamente."
      },
      {
        subtitulo: "Pesquisa de satisfação no momento certo",
        conteudo: "Dias após a entrega ou conclusão do serviço, um fluxo dispara uma pesquisa rápida. Notas altas convidam para avaliação no Google; notas baixas alertam o gestor imediatamente."
      },
      {
        subtitulo: "Campanhas personalizadas de reativação",
        conteudo: "Clientes sem compras há 60 ou 90 dias recebem mensagens contextuais baseadas no histórico real de aquisição, gerando novas oportunidades comerciais no piloto."
      }
    ]
  },
  {
    titulo: "Qualificação de Leads do Instagram e Tráfego Pago: Zero Desperdício de Verba de Marketing",
    descricao: "Conecte formulários de anúncios e DMs do Instagram a um agente de IA no WhatsApp para responder e qualificar em segundos.",
    categoria: "Automação & IA",
    tags: ["Marketing", "Tráfego Pago", "Instagram", "Leads", "WhatsApp"],
    secoes: [
      {
        subtitulo: "O gargalo entre o clique no anúncio e o atendimento",
        conteudo: "Não adianta otimizar campanhas no Meta ou Google Ads se o lead preenche o formulário e espera até o dia seguinte para receber um simples 'olá'."
      },
      {
        subtitulo: "Resposta instantânea multicanal",
        conteudo: "Assim que o lead envia uma mensagem no Direct ou preenche um Lead Ad, a automação inicia o atendimento em segundos, identifica perfil e urgência e registra tudo no CRM."
      },
      {
        subtitulo: "Atribuição real de ROI por campanha",
        conteudo: "Com a origem UTM salva automaticamente do anúncio até o fechamento no CRM, você descobre exatamente quais criativos geram vendas reais."
      }
    ]
  },
  {
    titulo: "Aprovações Internas e Compras Via WhatsApp: Elimine E-mails Perdidos e Gargalos de Diretoria",
    descricao: "Centralize solicitações de compra, reembolsos e aprovações operacionais em fluxos rápidos com registro automático no financeiro.",
    categoria: "Eficiência Operacional",
    tags: ["Compras", "Aprovações", "Gestão", "Workflow", "Compliance"],
    secoes: [
      {
        subtitulo: "Pedidos urgentes parados na caixa de entrada",
        conteudo: "Quando solicitações de compra trafegam por mensagens soltas e e-mails, ninguém sabe quem aprovou, qual era o orçamento ou por que o fornecedor ainda não foi pago."
      },
      {
        subtitulo: "Fluxo de aprovação em 1 clique",
        conteudo: "O solicitante preenche um formulário simples; o gestor responsável recebe um resumo no WhatsApp ou Slack com valor, centro de custo e botões de aprovar ou recusar."
      },
      {
        subtitulo: "Histórico auditável automático",
        conteudo: "Cada decisão fica gravada no banco de dados com data, horário e responsável, alimentando o contas a pagar sem redigitação."
      }
    ]
  }
];

function slugify(text) {
  return text
    .toString()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^\w\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
}

function calcularTempoLeitura(texto) {
  const palavras = texto.trim().split(/\s+/).length;
  const minutos = Math.max(1, Math.ceil(palavras / 200));
  return `${minutos} min de leitura`;
}

function obterDataHojeJST() {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Tokyo' }).format(new Date());
}

function gerarPostMarkdown(tema) {
  const hoje = obterDataHojeJST();
  const slug = slugify(tema.titulo);

  let corpoArtigo = `Em um cenário corporativo cada vez mais dinâmico, **a eficiência operacional e a automação de processos** deixaram de ser meros diferenciais técnicos para se tornarem o alicerce fundamental de sustentabilidade e lucro de empresas médias.\n\n`;

  tema.secoes.forEach(sec => {
    corpoArtigo += `## ${sec.subtitulo}\n\n${sec.conteudo}\n\n`;
  });

  corpoArtigo += `---

## O Impacto Direto nos Resultados do Seu Negócio

Implementar essas melhorias traz benefícios palpáveis já nas primeiras semanas:
- **Redução drástica do tempo de resposta:** Passando de horas para segundos.
- **Proteção da margem operacional:** Aumento da receita sem a necessidade de inflar a folha de pagamento.
- **Governança e precisão:** Eliminação de gargalos decorrentes de esquecimentos ou erros de digitação.

---

> **Quer destravar a operação da sua empresa?**  
> Fale com a equipe da [SolBotz](/) e agende um Diagnóstico Operacional Estratégico. Analisamos seus processos atuais e desenhamos o plano de ação ideal para acelerar seu crescimento.
`;

  const readTime = calcularTempoLeitura(corpoArtigo);
  const esc = (s) => String(s).replace(/\\/g, '\\\\').replace(/"/g, '\\"');

  return `---
title: "${esc(tema.titulo)}"
description: "${esc(tema.descricao)}"
pubDate: ${hoje}
author: "Alex Ferreira | SolBotz"
category: "${esc(tema.categoria)}"
tags: ${JSON.stringify(tema.tags)}
coverImage: "/solbotz.jpeg"
readTime: "${readTime}"
featured: false
---

${corpoArtigo}`;
}

function extrairTitulosExistentes(arquivos) {
  const titulos = [];
  for (const arquivo of arquivos) {
    const conteudo = fs.readFileSync(path.join(BLOG_DIR, arquivo), 'utf8');
    const match = conteudo.match(/^title:\s*"?(.*?)"?\s*$/m);
    if (match?.[1]) {
      titulos.push(match[1].replace(/\\"/g, '"').trim());
    }
  }
  return titulos;
}

async function gerarTemaComIA(titulosExistentes) {
  const prompt = `Você é o editor-chefe do blog da SolBotz (consultoria de automação, n8n, integrações e agentes de IA para pequenas e médias empresas no Brasil).
Crie UM artigo inédito em português do Brasil com tema prático e diferente de TODOS os artigos já publicados abaixo:
${titulosExistentes.map((t, i) => `${i + 1}. ${t}`).join('\n')}

Responda EXCLUSIVAMENTE com um JSON válido (sem markdown) neste formato exato:
{
  "titulo": "Título específico, profissional e atrativo (60-85 caracteres)",
  "descricao": "Resumo executivo de 1 frase (120-160 caracteres)",
  "categoria": "Automação & IA" | "Eficiência Operacional" | "Cases & Estratégia",
  "tags": ["Tag1", "Tag2", "Tag3", "Tag4"],
  "secoes": [
    { "subtitulo": "Subtítulo 1", "conteudo": "Parágrafo detalhado e prático (3-4 frases)." },
    { "subtitulo": "Subtítulo 2", "conteudo": "Parágrafo detalhado e prático (3-4 frases)." },
    { "subtitulo": "Subtítulo 3", "conteudo": "Parágrafo detalhado e prático (3-4 frases)." }
  ]
}`;

  const geminiKey = process.env.GEMINI_API_KEY;
  if (geminiKey) {
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(geminiKey)}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: { responseMimeType: 'application/json', temperature: 0.9 }
        })
      }
    );
    if (res.ok) {
      const data = await res.json();
      const raw = data?.candidates?.[0]?.content?.parts?.[0]?.text;
      if (raw) return JSON.parse(raw);
    }
  }

  const openaiKey = process.env.OPENAI_API_KEY;
  if (openaiKey) {
    const res = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${openaiKey}`
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        response_format: { type: 'json_object' },
        temperature: 0.9,
        messages: [{ role: 'user', content: prompt }]
      })
    });
    if (res.ok) {
      const data = await res.json();
      const raw = data?.choices?.[0]?.message?.content;
      if (raw) return JSON.parse(raw);
    }
  }

  return null;
}

// Execução
const args = process.argv.slice(2);
const isAuto = args.includes('--auto');
const isGit = args.includes('--git');
const topicIdx = args.indexOf('--topic');
const customTopic = topicIdx !== -1 ? args[topicIdx + 1] : null;

if (!fs.existsSync(BLOG_DIR)) {
  fs.mkdirSync(BLOG_DIR, { recursive: true });
}

const arquivosExistentes = fs.readdirSync(BLOG_DIR).filter(f => f.endsWith('.md'));
const postsExistentes = arquivosExistentes.map(f => f.replace('.md', ''));
const titulosExistentes = extrairTitulosExistentes(arquivosExistentes);
const titulosNormalizados = new Set(titulosExistentes.map(t => slugify(t)));

let temaEscolhido;

if (customTopic) {
  temaEscolhido = {
    titulo: customTopic,
    descricao: `Estratégias práticas sobre ${customTopic.toLowerCase()} para empresas que buscam alta eficiência operacional e automação inteligente.`,
    categoria: "Automação & IA",
    tags: ["Eficiência Operacional", "Automação", "IA", "Gestão"],
    secoes: [
      {
        subtitulo: "O desafio atual das empresas",
        conteudo: "Processos manuais e lentos continuam consumindo horas preciosas de equipes qualificadas, reduzindo a rentabilidade e a competitividade do negócio."
      },
      {
        subtitulo: "Como aplicar automação e IA de forma prática",
        conteudo: "Com a combinação de orquestradores modernos, APIs conectadas e modelos de inteligência artificial, é possível automatizar tarefas rotineiras com alta precisão e segurança."
      }
    ]
  };
} else {
  // Pega o próximo tema inédito disponível na fila
  const temasDisponiveis = bancoTemas.filter(t => {
    const s = slugify(t.titulo);
    return !postsExistentes.includes(s) && !titulosNormalizados.has(s);
  });

  if (temasDisponiveis.length > 0) {
    temaEscolhido = temasDisponiveis[0];
  } else {
    const temaIA = await gerarTemaComIA(titulosExistentes);
    if (
      temaIA &&
      temaIA.titulo &&
      Array.isArray(temaIA.secoes) &&
      temaIA.secoes.length > 0 &&
      !postsExistentes.includes(slugify(temaIA.titulo)) &&
      !titulosNormalizados.has(slugify(temaIA.titulo))
    ) {
      temaEscolhido = temaIA;
    } else {
      console.log('\nℹ️ [SOLBOTZ BLOG AGENT]: Todos os temas da fila já foram publicados e nenhuma API de IA gerou tema inédito. Nenhum post duplicado foi criado.');
      process.exit(0);
    }
  }
}

const slug = slugify(temaEscolhido.titulo);
const caminhoArquivo = path.join(BLOG_DIR, `${slug}.md`);

if (fs.existsSync(caminhoArquivo)) {
  console.log(`\nℹ️ [SOLBOTZ BLOG AGENT]: O artigo "${slug}" já existe. Pulando criação para evitar duplicidade.`);
  process.exit(0);
}

const conteudoMarkdown = gerarPostMarkdown(temaEscolhido);

fs.writeFileSync(caminhoArquivo, conteudoMarkdown.trim() + '\n', 'utf8');

console.log(`\n🤖 [SOLBOTZ BLOG AGENT]: Novo artigo gerado com sucesso!`);
console.log(`📌 Título: "${temaEscolhido.titulo}"`);
console.log(`📁 Arquivo: ${path.relative(PROJECT_ROOT, caminhoArquivo)}`);
console.log(`🌐 Rota: /blog/${slug}`);

if (isGit) {
  try {
    console.log('\n🚀 [AGENTE GIT]: Enviando post automaticamente para o GitHub e Vercel...');
    execSync('git add .', { stdio: 'inherit' });
    execSync(`git commit -m "feat(blog): novo artigo '${temaEscolhido.titulo}'"`, { stdio: 'inherit' });
    execSync('git push origin main', { stdio: 'inherit' });
    console.log('✅ Deploy disparado com sucesso na Vercel!');
  } catch (err) {
    console.error('⚠️ Aviso: Erro ao executar git push automático:', err.message);
  }
}
