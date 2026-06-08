export const MODULES = [
  {
    id: 1,
    title: 'Fundamentos de Segurança Digital',
    intro: 'Antes de proteger qualquer coisa, é preciso entender o que está em jogo. Segurança da informação é o conjunto de práticas que garante que os dados do seu negócio fiquem protegidos de pessoas não autorizadas, que se mantenham corretos e que estejam disponíveis quando você precisar. Para o microempreendedor, isso significa proteger cadastro de clientes, dados financeiros, senhas de acesso a sistemas e qualquer informação que, se vazada ou perdida, pode causar prejuízo.',
    blocks: [
      { title: 'O que é informação valiosa no seu negócio?', icon: 'Database', items: ['Cadastro de clientes com nome, telefone, CPF e endereço','Senhas de acesso ao banco, maquininha, redes sociais e e-mail','Dados financeiros: faturamento, dívidas, fluxo de caixa','Banco de fornecedores e condições de compra negociadas','Histórico de pedidos e preferências dos clientes','Fotos, artes e conteúdos criados para o negócio'] },
      { title: 'Por que o MEI é um alvo?', icon: 'Target', items: ['Geralmente não tem setor de TI ou suporte especializado','Usa ferramentas gratuitas e muitas vezes desatualizadas','Reutiliza senhas e não usa autenticação em dois fatores','Mistura uso pessoal e profissional no mesmo dispositivo','Não faz backups regulares dos dados do negócio','Criminosos sabem disso e atacam MEIs por serem alvos fáceis'] },
      { title: 'A tríade CID — o coração da ISO 27001', icon: 'Shield', items: ['C — Confidencialidade: só quem deve ver, vê','I — Integridade: os dados estão corretos e completos','D — Disponibilidade: você acessa quando precisar','Qualquer incidente viola ao menos um desses três princípios','A norma ISO 27001 organiza controles para proteger cada pilar','Aplicar os três pilares é suficiente para proteger 80% dos riscos comuns'] },
      { title: 'Conceitos básicos que você precisa conhecer', icon: 'BookOpen', items: ['Ameaça: qualquer coisa que pode causar dano (vírus, golpista, enchente)','Vulnerabilidade: fraqueza que permite uma ameaça causar dano (senha fraca)','Risco: probabilidade de uma ameaça explorar uma vulnerabilidade','Incidente: quando a ameaça realmente causa o dano','Controle: medida para reduzir o risco (antivírus, backup, senha forte)','LGPD: lei que obriga qualquer negócio a proteger dados pessoais de clientes'] }
    ],
    tip: 'Comece fazendo uma lista simples de tudo que seria prejudicial se fosse perdido ou vazado. Essa lista é o ponto de partida para proteger o seu negócio.'
  },
  {
    id: 2,
    title: 'Senhas e Autenticação Segura',
    intro: 'A senha ainda é a principal porta de entrada para os sistemas do seu negócio. Uma senha fraca ou reutilizada é como deixar a chave do seu estabelecimento embaixo do tapete. Criminosos usam programas automáticos que testam milhões de combinações por segundo — senhas curtas e simples são quebradas em segundos. Este módulo mostra como criar senhas que realmente protegem e como adicionar uma camada extra de segurança.',
    blocks: [
      { title: 'Como criar uma senha forte', icon: 'Key', items: ['Use no mínimo 12 caracteres — quanto mais longa, mais segura','Misture letras maiúsculas, minúsculas, números e símbolos (!@#$)','Nunca use seu nome, data de nascimento ou nome da empresa','Nunca use sequências óbvias: 123456, abcdef, qwerty','Crie frases-senha: "Minha@Padaria#Abriu2018!" é forte e memorável','Cada conta deve ter uma senha DIFERENTE — nunca reutilize'] },
      { title: 'Gerenciadores de Senha (gratuitos)', icon: 'Lock', items: ['Bitwarden: gratuito, código aberto, funciona em todos os dispositivos','Google Password Manager: integrado ao Chrome, prático para iniciantes','KeePass: gratuito, armazena senhas localmente no seu dispositivo','Você só precisa lembrar UMA senha mestra — o app guarda o resto','Esses apps geram senhas aleatórias e fortes automaticamente','São mais seguros do que usar a mesma senha em todo lugar'] },
      { title: 'Autenticação em Dois Fatores (2FA)', icon: 'Smartphone', items: ['O 2FA exige senha + um segundo código para entrar na conta','Mesmo se roubarem sua senha, não conseguem entrar sem o segundo fator','Ative no banco, e-mail, WhatsApp Business, Instagram e Google','Use o app Google Authenticator ou Authy — mais seguro que SMS','Como ativar: Configurações > Segurança > Verificação em dois passos','Guarde os códigos de recuperação num lugar seguro offline'] },
      { title: 'Gestão de acessos para funcionários', icon: 'Users', items: ['Cada funcionário deve ter seu próprio acesso — nunca compartilhar senhas','Dê acesso só ao que cada um precisa para trabalhar (princípio do mínimo)','Quando um funcionário sair, troque as senhas imediatamente','Mantenha uma lista de quem tem acesso ao quê — revise a cada 3 meses','Use e-mail corporativo para contas do negócio, não e-mail pessoal','Desative acessos de pessoas que não trabalham mais na empresa'] }
    ],
    tip: 'Comece hoje: instale o Bitwarden gratuitamente e ative o 2FA no seu e-mail e WhatsApp Business. São os dois passos mais importantes e levam menos de 15 minutos.'
  },
  {
    id: 3,
    title: 'Proteção Contra Phishing e Golpes',
    intro: 'Phishing é o tipo de golpe mais comum contra microempreendedores. O nome vem de "fishing" (pescaria): o criminoso joga uma isca — um e-mail falso, uma mensagem no WhatsApp, uma ligação convincente — e espera você morder. Esses golpes exploram urgência, medo e confiança. Conhecer as técnicas usadas é a melhor defesa.',
    blocks: [
      { title: 'Como identificar e-mails fraudulentos', icon: 'MailWarning', items: ['Verifique o endereço completo do remetente — não apenas o nome exibido','Erros de ortografia e português estranho são sinais de fraude','Urgência exagerada: "Sua conta será bloqueada em 24h" — suspeite sempre','Links encurtados ou endereços diferentes do site oficial','Pedem CPF, senha ou dados do cartão por e-mail? É golpe.','Banco, Receita Federal e Correios nunca pedem senha por e-mail'] },
      { title: 'Golpes mais comuns no WhatsApp', icon: 'MessageSquareWarning', items: ['Clonagem de conta: pedem código de 6 dígitos que chega por SMS','Nunca repasse esse código para ninguém — nem para quem diz ser o WhatsApp','Perfil falso do dono: criam conta com sua foto e pedem dinheiro a clientes','Ative a verificação em duas etapas no WhatsApp (Configurações > Conta)','Não clique em links de promoções enviados por desconhecidos','Avise seus clientes se sua conta for clonada — aviso público no Instagram'] },
      { title: 'Engenharia Social — a manipulação psicológica', icon: 'BrainCircuit', items: ['Criminosos pesquisam sobre você nas redes antes de agir','Fingem ser fornecedor, banco, cliente ou até funcionário do governo','Criam urgência artificial para você agir sem pensar','Ligam dizendo que sua maquininha está com problema e pedem acesso','Regra de ouro: desconfie de qualquer pedido inesperado, mesmo de conhecidos','Confirme sempre por outro canal (ligue de volta no número oficial)'] },
      { title: 'O que fazer se cair em um golpe', icon: 'AlertTriangle', items: ['Troque todas as senhas imediatamente, começando pelo e-mail','Avise o banco se dados financeiros foram comprometidos','Registre boletim de ocorrência na delegacia virtual do seu estado','Denuncie o golpe ao PROCON e à Safernet (safernet.org.br)','Avise clientes se os dados deles podem ter sido afetados (obrigação LGPD)','Documente tudo: prints, e-mails e conversas servem como prova'] }
    ],
    tip: 'Crie um hábito: antes de clicar em qualquer link recebido por e-mail ou WhatsApp, passe o mouse sobre ele (sem clicar) e leia o endereço completo. Se parecer estranho, não clique.'
  },
  {
    id: 4,
    title: 'Backup e Recuperação de Dados',
    intro: 'Imagine perder todo o cadastro de clientes, o histórico financeiro do ano, as fotos dos produtos e os contratos assinados — de uma hora para outra. Isso acontece com microempreendedores todos os dias: vírus, falha no HD, roubo do notebook ou simplesmente deletar um arquivo sem querer. A solução é simples: backup. Mas precisa ser feito do jeito certo para funcionar quando você precisar.',
    blocks: [
      { title: 'A Regra 3-2-1 de Backup', icon: 'Copy', items: ['3 cópias dos seus dados (original + 2 backups)','2 mídias diferentes (ex: nuvem + HD externo)','1 cópia fora do local físico (nuvem ou outro endereço)','Essa regra é usada por empresas do mundo todo e recomendada pela ISO','Protege contra roubo, incêndio, enchente e ransomware','Funciona mesmo para um MEI com poucos recursos financeiros'] },
      { title: 'Ferramentas gratuitas de backup', icon: 'Cloud', items: ['Google Drive: 15GB gratuitos — ideal para documentos e planilhas','OneDrive: 5GB grátis, integrado ao Windows automaticamente','iCloud: para quem usa iPhone e Mac — sincroniza automaticamente','Google Fotos: backup ilimitado de imagens (qualidade padrão)','HD externo: compre um de 1TB (~R$300) para backups locais','Configure o backup automático — não dependa de lembrar manualmente'] },
      { title: 'O que deve estar no backup', icon: 'FolderArchive', items: ['Cadastro de clientes e fornecedores (planilhas ou exportação do sistema)','Arquivos financeiros: notas fiscais, contratos, comprovantes','Fotos de produtos, artes e materiais de marketing','Configurações e dados de sistemas de gestão','E-mails importantes (ative backup no Gmail)','Documentos da empresa: alvará, contrato social, certificado digital'] },
      { title: 'Como testar se o backup funciona', icon: 'TestTube', items: ['Backup sem teste é só esperança — faça o teste a cada 3 meses','Escolha 3 arquivos aleatórios do backup e tente abri-los','Simule uma restauração: copie do backup para outro local e abra','Verifique se os arquivos mais recentes estão realmente no backup','Documente o procedimento de restauração para usar sob pressão','Se o backup estiver com problema, melhor descobrir antes de precisar'] }
    ],
    tip: 'Configure agora o Google Drive no seu computador para sincronizar automaticamente a pasta "Documentos". É gratuito, leva 5 minutos e já protege os seus arquivos mais importantes.'
  },
  {
    id: 5,
    title: 'Segurança em Redes e Wi-Fi',
    intro: 'A rede Wi-Fi do seu negócio é como a porta de entrada da sua loja digital. Uma rede mal configurada permite que pessoas de fora interceptem tudo que passa por ela: senhas, transações, mensagens. Também é por onde vírus se espalham entre computadores e celulares. A boa notícia é que a maioria das configurações de segurança de rede são gratuitas e feitas uma única vez.',
    blocks: [
      { title: 'Configure seu roteador corretamente', icon: 'Router', items: ['Troque o usuário e senha padrão de acesso ao roteador (admin/admin é perigoso)','Use criptografia WPA3 ou pelo menos WPA2 — nunca WEP','Dê um nome (SSID) neutro ao Wi-Fi — não use seu nome ou o nome do negócio','Mantenha o firmware do roteador atualizado (verifique a cada 6 meses)','Desative o acesso remoto ao roteador se não usar','Acesse o roteador pelo endereço 192.168.0.1 no navegador'] },
      { title: 'Separe a rede de clientes da rede interna', icon: 'Network', items: ['Crie uma rede "guest" separada para clientes — a maioria dos roteadores permite','Na rede para clientes: só internet, sem acesso aos seus dispositivos internos','Sua rede interna: computador, impressora fiscal, sistema de gestão','Assim, um vírus no celular de um cliente não chega ao seu computador','Dê senhas diferentes para as duas redes e troque a de clientes mensalmente','Roteadores TP-Link, Intelbras e D-Link modernos têm essa função facilmente'] },
      { title: 'Riscos do Wi-Fi público e como se proteger', icon: 'Wifi', items: ['Em redes públicas (café, aeroporto), alguém pode interceptar sua conexão','Nunca acesse o banco ou sistemas de pagamento em Wi-Fi público','Use dados móveis do celular para transações financeiras quando estiver fora','VPN gratuita: ProtonVPN criptografa sua conexão em qualquer rede','Desative a reconexão automática a redes Wi-Fi — pode conectar a redes maliciosas','Prefira a rede 4G/5G do seu plano de dados para uso profissional externo'] },
      { title: 'Monitore quem está na sua rede', icon: 'Activity', items: ['No painel do roteador, veja quais dispositivos estão conectados','Se aparecer algo que você não reconhece, troque a senha do Wi-Fi','App Fing (gratuito, Android e iOS) mostra todos os dispositivos na rede','Limite quantos dispositivos podem conectar ao mesmo tempo','Configure o roteador para enviar alerta de novo dispositivo conectado','Revise a lista de dispositivos conectados uma vez por semana'] }
    ],
    tip: 'Verifique agora: acesse as configurações do seu roteador e veja se a criptografia está em WPA2 ou WPA3. Se estiver em WEP ou "aberto", troque imediatamente — você está desprotegido.'
  },
  {
    id: 6,
    title: 'Proteção de Dados e LGPD',
    intro: 'A Lei Geral de Proteção de Dados (Lei nº 13.709/2018 — LGPD) se aplica a qualquer negócio que colete ou use dados pessoais de clientes, fornecedores ou funcionários — inclusive MEIs. Isso significa que se você guarda o nome, CPF, telefone ou endereço de qualquer pessoa, você tem obrigações legais. Descumprir pode gerar multas e processos.',
    blocks: [
      { title: 'O que a LGPD exige do MEI', icon: 'Scale', items: ['Coletar só os dados que são realmente necessários para o serviço','Informar ao cliente para que os dados serão usados (transparência)','Proteger os dados com medidas de segurança adequadas','Não compartilhar dados com terceiros sem autorização do cliente','Excluir os dados quando solicitado pelo cliente','Notificar a ANPD e os clientes em caso de vazamento'] },
      { title: 'Dados que você provavelmente coleta', icon: 'FileText', items: ['Nome e contato de clientes para WhatsApp, delivery e agendamentos','CPF para emissão de nota fiscal','Endereço para entrega de produtos','Dados de pagamento (mesmo que só o comprovante do PIX)','Foto ou imagem do cliente nas redes sociais (requer autorização)','E-mail para envio de promoções (requer consentimento explícito)'] },
      { title: 'Como se adequar na prática', icon: 'CheckSquare', items: ['Crie um texto simples de consentimento para novos clientes assinarem','Informe no seu WhatsApp Business ou site como os dados são usados','Mantenha uma planilha de quem autorizou receber promoções','Proteja com senha qualquer arquivo que contenha dados de clientes','Não compartilhe listas de clientes com parceiros sem autorização','Se um cliente pedir para excluir seus dados, atenda em até 15 dias'] },
      { title: 'Em caso de vazamento de dados', icon: 'Siren', items: ['Identifique o que foi exposto e quantas pessoas foram afetadas','Notifique os clientes afetados o quanto antes','Informe à ANPD (anpd.gov.br) em até 72 horas em casos graves','Documente o que aconteceu e quais medidas foram tomadas','Corrija a vulnerabilidade que causou o vazamento imediatamente','Guarde registros do incidente por pelo menos 5 anos'] }
    ],
    tip: 'Acesse anpd.gov.br — a Autoridade Nacional de Proteção de Dados disponibiliza guias gratuitos e simplificados especialmente para pequenos negócios e MEIs.'
  },
  {
    id: 7,
    title: 'Segurança em Pagamentos Digitais',
    intro: 'O PIX, as maquininhas, o link de pagamento e o e-commerce trouxeram enorme comodidade para os microempreendedores. Mas também trouxeram novos tipos de fraude. Criminosos criam QR Codes falsos, comprovantes de PIX adulterados, solicitam estorno de pagamentos inexistentes e invadem sistemas de vendas online.',
    blocks: [
      { title: 'Fraudes com PIX — como se proteger', icon: 'QrCode', items: ['Sempre confirme o nome do destinatário antes de enviar qualquer PIX','Comprovante de PIX pode ser editado — sempre verifique no extrato do banco','Nunca libere produto ou serviço antes de ver o valor cair na conta','Ative notificação de recebimento no aplicativo do seu banco','Desconfie de clientes que pedem estorno logo após pagar','Use a chave PIX do CNPJ para recebimentos empresariais'] },
      { title: 'Segurança com maquininha', icon: 'CreditCard', items: ['Nunca empreste sua maquininha para terceiros','Confira o valor no visor da maquininha antes de pedir a senha ao cliente','Mantenha o software da maquininha sempre atualizado','Ao fechar o dia, confira o relatório de transações com seus registros','Se a maquininha apresentar comportamento estranho, acione a operadora','Nunca aceite maquininhas de origem duvidosa ou alugadas de desconhecidos'] },
      { title: 'Vendas online e e-commerce', icon: 'ShoppingCart', items: ['Use plataformas conhecidas (Shopee, Mercado Livre) que têm antifraude','Nunca aceite pagamento por fora da plataforma — você perde a proteção','Desconfie de pedidos grandes de compradores novos para regiões distantes','Analise pedidos com muita urgência — pode ser tentativa de fraude','Configure limite máximo de tentativas de pagamento no checkout','Ative autenticação em dois fatores na conta do marketplace'] },
      { title: 'Monitoramento financeiro diário', icon: 'LineChart', items: ['Verifique o extrato bancário todos os dias — anomalias são detectadas cedo','Configure alertas de transação no app do banco (SMS ou push)','Qualquer transação não reconhecida, ligue imediatamente ao banco','Mantenha registros próprios de venda e compare com o banco semanalmente','Estabeleça um horário fixo de conferência — parte da rotina do negócio','Bloqueie cartões e contas imediatamente se suspeitar de comprometimento'] }
    ],
    tip: 'Implemente o hábito de verificar o extrato bancário todo dia antes de abrir o negócio. Detectar uma transação suspeita em 24 horas aumenta muito a chance de recuperar o valor.'
  },
  {
    id: 8,
    title: 'Resposta a Incidentes',
    intro: 'Mesmo tomando todas as precauções, incidentes podem acontecer. Um vírus pode ser instalado por um funcionário sem querer, uma senha pode ser comprometida, um ataque pode derrubar seu sistema no dia mais movimentado do mês. O que define o impacto de um incidente não é só o ataque em si, mas o quanto você está preparado para responder.',
    blocks: [
      { title: 'Sinais de que você foi atacado', icon: 'OctagonAlert', items: ['Computador lento, travando ou se comportando de forma estranha','Arquivos que aparecem criptografados ou com extensão diferente (ransomware)','Contas bancárias com movimentações que você não fez','Clientes recebendo mensagens enviadas "por você" que você não mandou','Antivírus desativado sem você ter feito isso','Popup pedindo resgate para liberar arquivos — isso é ransomware'] },
      { title: 'Primeiros passos — contenção', icon: 'ShieldAlert', items: ['Desconecte o dispositivo afetado da internet (cabo e Wi-Fi) imediatamente','Não desligue o computador — pode dificultar a análise posterior','Anote tudo que aconteceu com hora e data — será necessário para o BO','Se for ataque bancário, ligue para o banco imediatamente e bloqueie a conta','Não tente "consertar" sozinho — você pode piorar a situação','Isole o dispositivo afetado dos demais da rede'] },
      { title: 'Como comunicar o incidente', icon: 'Megaphone', items: ['Avise seus clientes se os dados deles podem ter sido comprometidos','Seja transparente — a LGPD exige notificação em casos de vazamento','Comunicado simples: o que aconteceu, o que foi afetado, o que você está fazendo','Informe parceiros e fornecedores se dados compartilhados foram expostos','Registre Boletim de Ocorrência na delegacia virtual do seu estado','Denuncie crimes digitais na Safernet: safernet.org.br/central-de-ajuda'] },
      { title: 'Análise e recuperação', icon: 'Wrench', items: ['Depois de contido o incidente, descubra como ele entrou','Feche a vulnerabilidade antes de reconectar o dispositivo à rede','Restaure os arquivos a partir do backup (você tem backup, certo?)','Troque todas as senhas que possam ter sido comprometidas','Documente o incidente: causa, impacto, ações tomadas, lições aprendidas','Revise suas práticas de segurança para evitar que aconteça de novo'] }
    ],
    tip: 'Salve os seguintes contatos agora: número do banco (no verso do cartão), Safernet (safernet.org.br), ANPD (anpd.gov.br) e a delegacia virtual do seu estado. Em momentos de crise, não haverá tempo para pesquisar.'
  }
];

export const DEPOIMENTOS = [
  { name:'Maria Aparecida Santos', role:'Proprietária · Salão de Beleza', loc:'Rio de Janeiro, RJ', text:'Depois de aplicar o guia no meu salão, aprendi a criar senhas fortes e ativar a verificação em duas etapas. Quando uma cliente me avisou que estavam tentando golpes no meu nome pelo WhatsApp, eu já sabia como agir rapidamente. O guia salvou minha reputação!', ini:'MA', av:'from-cyan-500 to-cyan-600', featured:true },
  { name:'Carlos Eduardo Ferreira', role:'MEI · Prestador de Serviços de TI', loc:'Niterói, RJ', text:'Como profissional de TI autônomo, achei que já sabia tudo sobre segurança. O guia me surpreendeu mostrando vulnerabilidades que eu tinha no meu próprio negócio, especialmente em relação à LGPD e ao tratamento de dados dos clientes.', ini:'CE', av:'from-emerald-500 to-emerald-600', featured:false },
  { name:'Ana Paula Rodrigues', role:'Microempreendedora · E-commerce de Moda', loc:'São Paulo, SP', text:'Tive um susto quando descobri que minha loja virtual estava vulnerável a fraudes. Com o módulo de segurança em pagamentos digitais do guia, implementei antifraude e nunca mais tive problemas. Recomendo para todo mundo que vende online!', ini:'AP', av:'from-cyan-400 to-emerald-500', featured:false },
  { name:'João Batista Oliveira', role:'MEI · Buffet e Eventos', loc:'Duque de Caxias, RJ', text:'Nunca pensei que meu negócio de buffet precisaria de segurança digital. Depois que um concorrente teve dados de clientes vazados, procurei o guia e aprendi sobre backup. Agora durmo tranquilo sabendo que meus dados estão protegidos.', ini:'JB', av:'from-purple-500 to-cyan-500', featured:false },
  { name:'Fernanda Lima Costa', role:'Proprietária · Lanchonete e Delivery', loc:'Belford Roxo, RJ', text:'O guia me ajudou a proteger meu sistema de pedidos. Seguindo as dicas do módulo sobre Wi-Fi, separei a rede dos clientes da rede interna do negócio. Simples de implementar e fez toda a diferença na segurança do sistema.', ini:'FL', av:'from-orange-500 to-cyan-500', featured:false },
  { name:'Roberto Carlos Mendes', role:'MEI · Fotógrafo Profissional', loc:'Rio de Janeiro, RJ', text:'Perdi todas as fotos de um casamento por causa de um ransomware. Depois desse pesadelo, encontrei este guia e aprendi a fazer backup seguindo a regra 3-2-1. Agora tenho cópias na nuvem e em HD externo. Nunca mais passei por isso.', ini:'RC', av:'from-red-500 to-orange-500', featured:true },
];

export const REFS = [
  { type:'Norma', citation:'ASSOCIAÇÃO BRASILEIRA DE NORMAS TÉCNICAS. ABNT NBR ISO/IEC 27001: Tecnologia da Informação — Técnicas de Segurança — Sistemas de Gestão da Segurança da Informação — Requisitos. 2. ed. Rio de Janeiro: ABNT, 2013.', year:'2013' },
  { type:'Norma', citation:'ASSOCIAÇÃO BRASILEIRA DE NORMAS TÉCNICAS. ABNT NBR ISO/IEC 27002: Tecnologia da Informação — Técnicas de Segurança — Código de Prática para a Gestão da Segurança da Informação. Rio de Janeiro: ABNT, 2013.', year:'2013' },
  { type:'Livro', citation:'FONTES, Edison. Praticando a Segurança da Informação. Rio de Janeiro: Brasport, 2008. 276 p. ISBN 978-85-7452-375-8.', year:'2008' },
  { type:'Livro', citation:'CERT.BR. Cartilha de Segurança para Internet. São Paulo: Comitê Gestor da Internet no Brasil, 2012. Disponível em: https://cartilha.cert.br. Acesso em: maio 2026.', year:'2012', url:'https://cartilha.cert.br' },
  { type:'Livro', citation:'STALLINGS, William. Criptografia e Segurança de Redes: Princípios e Práticas. 4. ed. São Paulo: Pearson Prentice Hall, 2008. 492 p. ISBN 978-85-7605-119-4.', year:'2008' },
  { type:'Livro', citation:'SÊMOLA, Marcos. Gestão da Segurança da Informação: Uma Visão Executiva. 2. ed. Rio de Janeiro: Elsevier, 2014. 200 p. ISBN 978-85-352-7417-9.', year:'2014' },
  { type:'Lei', citation:'BRASIL. Lei nº 13.709, de 14 de agosto de 2018. Lei Geral de Proteção de Dados Pessoais (LGPD). Diário Oficial da União, Brasília, DF, 15 ago. 2018.', year:'2018', url:'http://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm' },
  { type:'Lei', citation:'BRASIL. Lei Complementar nº 128, de 19 de dezembro de 2008. Altera a Lei Complementar nº 123/2006 e cria a figura do Microempreendedor Individual (MEI). Diário Oficial da União, Brasília, DF, 22 dez. 2008.', year:'2008' },
  { type:'Artigo', citation:'NAKAMURA, Emilio Tissato; GEUS, Paulo Lício de. Segurança de Redes em Ambientes Cooperativos. São Paulo: Novatec, 2007. 468 p. ISBN 978-85-7522-136-9.', year:'2007' },
  { type:'Artigo', citation:'REZENDE, Denis Alcides; ABREU, Aline França de. Tecnologia da Informação Aplicada a Sistemas de Informação Empresariais. 9. ed. São Paulo: Atlas, 2013.', year:'2013' },
  { type:'Site', citation:'ANPD — AUTORIDADE NACIONAL DE PROTEÇÃO DE DADOS. Guia Orientativo para Definições dos Agentes de Tratamento de Dados Pessoais. Brasília: ANPD, 2023. Disponível em: https://www.gov.br/anpd. Acesso em: maio 2026.', year:'2023', url:'https://www.gov.br/anpd' },
  { type:'Site', citation:'CERT.BR. Estatísticas dos Incidentes Reportados ao CERT.br. São Paulo: NIC.br, 2024. Disponível em: https://www.cert.br/stats. Acesso em: maio 2026.', year:'2024', url:'https://www.cert.br/stats' },
  { type:'Site', citation:'SERPRO. Segurança Digital para Pequenos Negócios. Brasília: Serviço Federal de Processamento de Dados, 2023. Disponível em: https://www.serpro.gov.br. Acesso em: maio 2026.', year:'2023', url:'https://www.serpro.gov.br' },
];

export const CHECKLIST = [
  'Ative autenticação em dois fatores em todas as contas',
  'Use senhas únicas com mais de 12 caracteres por serviço',
  'Faça backup semanal dos dados em nuvem e disco externo',
  'Mantenha sistemas operacionais e softwares atualizados',
  'Instale antivírus confiável e mantenha-o atualizado',
  'Nunca clique em links suspeitos em e-mails ou mensagens',
  'Evite acessar bancos em redes Wi-Fi públicas',
  'Treine colaboradores sobre boas práticas de segurança',
  'Defina política de acesso — cada um acessa só o necessário',
  'Monitore movimentações financeiras e alertas de transações',
];

export const THREATS = [
  { name:'Phishing', desc:'E-mails e mensagens falsas que roubam credenciais', lvl:'high', lbl:'Alto' },
  { name:'Ransomware', desc:'Vírus que criptografa e sequestra os dados do negócio', lvl:'crit', lbl:'Crítico' },
  { name:'Fraude Bancária', desc:'Transações não autorizadas e PIX adulterado', lvl:'crit', lbl:'Crítico' },
  { name:'Senhas Fracas', desc:'Acesso indevido por senhas simples ou reutilizadas', lvl:'high', lbl:'Alto' },
  { name:'Engenharia Social', desc:'Manipulação psicológica para obter dados sigilosos', lvl:'med', lbl:'Médio' },
  { name:'Wi-Fi Inseguro', desc:'Interceptação de dados em redes públicas ou abertas', lvl:'med', lbl:'Médio' },
];

export const NX_FEATS = [
  'Comércio de Equipamentos de Telefonia',
  'Recarga de Cartuchos para Informática',
  'Treinamento e Instrução em Informática',
  'Manutenção de Computadores e Periféricos',
  'Instalação de Redes de Computadores',
  'Manutenção de Equipamentos de Comunicação',
];
