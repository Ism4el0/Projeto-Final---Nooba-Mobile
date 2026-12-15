export interface ExamOtherSection {
  heading: string
  paragraphs: string[]
}

export interface ExamPreparation {
  slug: string
  title: string
  sinonimia?: string
  unidades?: string
  preparo: string[]
  outrasInformacoes?: ExamOtherSection[]
}

export const examPreparations: ExamPreparation[] = [
  {
    "slug": "acufenometria",
    "title": "Acufenometria",
    "sinonimia": "Acufenometria",
    "preparo": [
      "Não expor-se a sons fortes e não usar aparelhos sonoros pelo menos 14 horas antes do exame. Caso você trabalhe em ambiente ruidoso, procure realizar o exame após uma boa noite de sono ou logo após uma pausa de descanso no final de semana. É fundamental trazer o exame de audiometria realizado há pelo menos 60 dias. A análise sequencial das audiometrias realizadas anteriormente permite uma avaliação e um diagnóstico mais conclusivos.",
      "Caso você tenha em mãos solicitações de outros exames, informe ao atendente para que todos sejam marcados numa sequência mais adequada. Caso o seu médico tenha orientado para fazer remoção de cerúmen antes da audiometria, informe ao atendente para que o agendamento com o seu médico seja feito em horário anterior ao exame."
    ],
    "outrasInformacoes": [
      {
        "heading": "O que é?",
        "paragraphs": [
          "É realizado numa cabine acústica, devidamente calibrada, e com a ajuda de um audiômetro, o fonoaudiólogo emite sons diferentes para que o paciente faça a comparação e informe qual o tipo, a frequência sonora (aguda ou grave), e qual a intensidade (volume) que mais se assemelha ao seu zumbido."
        ]
      },
      {
        "heading": "Como é feito",
        "paragraphs": [
          "O exame é feito dentro de uma cabine, colocando-se fones que emitem alguns tipos de som na orelha (tom puro ou similar ou sons de fala) e o paciente responde aos comandos do avaliador."
        ]
      },
      {
        "heading": "Para que serve",
        "paragraphs": [
          "Serve para identificar o tipo (frequência sonora) e a intensidade (volume) do zumbido do paciente."
        ]
      }
    ]
  },
  {
    "slug": "audiometria-tonal-vocal-e-imitanciometria",
    "title": "Audiometria tonal, vocal e imitanciometria",
    "sinonimia": "Audiometria tonal, vocal e imitanciometria – adultos e crianças",
    "preparo": [
      "Não expor-se a sons fortes e não usar aparelhos sonoros pelo menos 14 horas antes do exame. Caso você trabalhe em ambiente ruidoso, procure realizar o exame após uma boa noite de sono ou logo após uma pausa de descanso no final de semana. Se tiver audiometria realizada anteriormente, é fundamental trazê-la para análise no dia agendado. A análise sequencial das audiometrias realizadas anteriormente permite uma avaliação e um diagnóstico mais conclusivos.",
      "Caso você tenha em mãos solicitações de outros exames, informe ao atendente para que todos sejam marcados numa sequência mais adequada. Caso o seu médico tenha orientado para fazer remoção de cerúmen antes da audiometria, informe ao atendente para que o agendamento com o seu médico seja feito em horário anterior ao exame.",
      "Recomendações especiais para CRIANÇAS:",
      "• Aos pais: procurem estar tranqüilos, sem outras preocupações, para que o seu filho também esteja tranqüilo na hora do exame.",
      "• Evite trazer muitos acompanhantes (no máximo um, além da mãe).",
      "• No dia do exame, não realize nenhum outro procedimento tais como consulta, exames ou vacinas. Isso poderá cansar e irritar a criança.",
      "• A criança deverá estar bem alimentada para que consiga responder bem aos estímulos sonoros.",
      "• Não expor-se a sons fortes e não usar fone de ouvido (com música) pelo menos 14 horas antes do exame.",
      "• Trazer resultados de exames auditivos anteriores (caso tenha feito algum na maternidade ou em outra clínica).",
      "• Lembre-se: por ser um exame subjetivo e que depende de cooperação por parte da criança, o horário previsto para o atendimento pode não ser exato. Procurem evitar agendamento de outros compromissos no mesmo turno, pois a criança poderá demandar mais tempo que o previsto para a conclusão de todas as etapas do exame."
    ],
    "outrasInformacoes": [
      {
        "heading": "O que é?",
        "paragraphs": [
          "É um exame realizado para pesquisar se há alguma alteração na audição do paciente. A audição é um dos cinco sentidos que mais sofre alterações em determinadas épocas da vida, sobretudo na infância e a partir dos 50 anos de idade e em função de algumas doenças concomitantes."
        ]
      },
      {
        "heading": "Como é feito",
        "paragraphs": [
          "O exame é feito dentro de uma cabine, colocando-se fones que emitem alguns tipos de som na orelha (tom puro ou similar ou sons de fala) e o paciente responde a cada vez que escuta estes sons. Nas crianças muito pequenas, o estímulo sonoro pode ser feito através de instrumentos sonoros (audiometria comportamental) ou caixas de som (sistema de campo livre).\nA Imitanciometria ou Impedanciometria é uma parte da avaliação auditiva que analisa o ouvido médio, a cavidade timpânica. Consiste num pequeno dispositivo (sonda) que é introduzido na parte externa do canal auditivo e mede “a pressão” dentro desta cavidade, bem como os reflexos da musculatura interna do ouvido."
        ]
      },
      {
        "heading": "Para que serve",
        "paragraphs": [
          "Serve para medir o mínimo de som que o paciente escuta, categorizar os tipos de perda auditiva e o grau de perda auditiva."
        ]
      }
    ]
  },
  {
    "slug": "avaliacao-dinamica-do-canto",
    "title": "Avaliação dinâmica do canto",
    "sinonimia": "Avaliação dinâmica do canto",
    "preparo": [
      "Preparo para o Exame\nPara garantir a segurança e a eficácia do exame, siga as orientações abaixo:",
      "Na Véspera do Exame",
      "• Jejum: Não é necessário jejum completo. Evite apenas alimentos pesados ou muito condimentados, especialmente se o exame for pela manhã.",
      "• Medicações: Continue tomando seus medicamentos habituais, a menos que seu médico indique o contrário.",
      "No Dia do Exame",
      "• Jejum Parcial: Evite alimentos e bebidas nas duas horas que antecedem o exame.",
      "• Higiene Nasal: Realize a limpeza nasal com soro fisiológico, se possível, para facilitar a passagem do endoscópio.",
      "• Evite: Uso de maquiagens e produtos cosméticos ao redor do nariz e boca.",
      "Durante o Exame",
      "• Posição: Você será posicionado sentado, com a cabeça ligeiramente inclinada para trás.",
      "• Anestesia: Uma anestesia tópica (em spray) será aplicada nas narinas e garganta para minimizar o desconforto.",
      "• Procedimento: O endoscópio será inserido suavemente pelo nariz, permitindo a visualização das estruturas internas.",
      "• Duração: O exame dura o tempo necessário para avaliação da dinâmica da laringe nas diversas tarefas vocais e de canto, geralmente de 20 a 30 minutos.",
      "Após o Exame",
      "• Alimentação: Você pode retomar a alimentação normal logo após o término do exame, salvo orientação contrária.",
      "• Desconforto: É comum sentir um leve desconforto na garganta ou nariz por algumas horas.",
      "• Retorno às Atividades: Normalmente, você poderá retomar suas atividades diárias imediatamente após o exame.",
      "Possíveis Efeitos Colaterais",
      "• Irritação temporária no nariz ou garganta",
      "• Sensação de náusea leve",
      "• Pequeno sangramento nasal, que é muito raro.",
      "Observação Importante\nCaso esteja gripado ou resfriado, o exame deverá ser reagendado."
    ],
    "outrasInformacoes": [
      {
        "heading": "O que é a Avaliação Dinâmica do Canto?",
        "paragraphs": [
          "A Avaliação Dinâmica do Canto é um exame que permite a visualização detalhada das cavidades nasais, faringe e laringe durante o canto. Ele é realizado por meio de um endoscópio flexível, inserido pelo nariz, proporcionando imagens em tempo real dessas regiões. O exame permite a realização de tarefas vocais específicas, bem como a visualização das estruturas durante a performance do canto. Dessa forma, o aprimoramento do desempenho pode ser monitorado pelo otorrinolaringologista e pelos profissionais que acompanham o paciente, como fonoaudiólogo e professor de canto."
        ]
      },
      {
        "heading": "Indicações do Exame",
        "paragraphs": [
          "O exame é indicado para todos os cantores para prevenção, diagnóstico e tratamento das diversas patologias que podem acometer as cordas vocais."
        ]
      }
    ]
  },
  {
    "slug": "avaliacao-do-ganho-funcional",
    "title": "Avaliação do ganho funcional",
    "sinonimia": "Avaliação do ganho funcional",
    "preparo": [
      "Não expor-se a sons fortes e caso você trabalhe em ambiente ruidoso, procure realizar o exame após uma boa noite de sono ou logo após uma pausa de descanso no final de semana. É fundamental trazer o exame de audiometria realizado há pelo menos 60 dias. A análise sequencial das audiometrias realizadas anteriormente permite uma avaliação e um diagnóstico mais conclusivos.",
      "Caso você tenha em mãos solicitações de outros exames, informe ao atendente para que todos sejam marcados numa sequência mais adequada. Caso o seu médico tenha orientado para fazer remoção de cerúmen antes da audiometria, informe ao atendente para que o agendamento com o seu médico seja feito em horário anterior ao exame."
    ],
    "outrasInformacoes": [
      {
        "heading": "O que é?",
        "paragraphs": [
          "É um exame que avalia Diferença em decibéis entre os limiares auditivos do paciente com e sem uso da prótese auditiva(equipamento e amplificação sonora). É uma medida subjetiva de avaliação, pois depende da resposta do paciente, realizado numa cabine acústica, devidamente calibrada."
        ]
      },
      {
        "heading": "Como é feito",
        "paragraphs": [
          "O exame é feito pesquisando os limiares do paciente dentro de uma cabine acústica, em campo livre, primeiro com o paciente sem o uso dos seus aparelhos auditivos e depois com seus AASI’s nos ouvidos."
        ]
      },
      {
        "heading": "Para que serve",
        "paragraphs": [
          "Estabelecer a diferença de limiares tonais do paciente sem o uso dos aparelhos auditivos e depois com os aparelhos, demonstrando assim, as possíveis vantagens na utilização dos equipamentos de amplificação sonora."
        ]
      }
    ]
  },
  {
    "slug": "avaliacao-do-processamento-auditivo-central-pac",
    "title": "Avaliação do Processamento Auditivo Central (PAC)",
    "sinonimia": "Avaliação do Processamento Auditivo Central (PAC)",
    "preparo": [
      "É necessário apresentar exames audiológicos atualizados (audiometria, imitanciometria, BERA e otoemissões) com no máximo 30 dias.",
      "• A partir de 13 anos;",
      "• Audição normal confirmada por exames atualizados;",
      "• Encaminhamento de profissional habilitado (otorrinolaringologista, psicopedagogo, psicólogo ou neurologista);",
      "• Ter realizado consulta recente com otorrino para descartar alterações no conduto auditivo;",
      "• Trazer os exames audiológicos (realizados nos últimos 30 dias)."
    ],
    "outrasInformacoes": [
      {
        "heading": "O que é?",
        "paragraphs": [
          "A Avaliação do Processamento Auditivo Central (PAC) analisa como o cérebro interpreta, organiza e compreende os sons captados pela audição. Mesmo pessoas com audição normal podem apresentar alterações nesse processamento, resultando em dificuldades de atenção, memória auditiva, compreensão de fala em ambientes ruidosos e habilidades de leitura e escrita."
        ]
      },
      {
        "heading": "Para que serve?",
        "paragraphs": [
          "O exame é indicado para crianças e adultos que apresentam queixas como:",
          "• Dificuldade escolar;",
          "• Desatenção e distração frequente;",
          "• Alterações na fala;",
          "• Dificuldade para leitura, escrita e interpretação de mensagens;",
          "• Incapacidade de entender conversas em locais ruidosos ou com várias pessoas falando ao mesmo tempo.",
          "• A identificação dessas alterações permite um diagnóstico preciso, possibilitando intervenções adequadas e personalizadas."
        ]
      },
      {
        "heading": "Como é feito?",
        "paragraphs": [
          "A avaliação é realizada em três sessões dentro de uma cabine acústica, com aplicação de testes específicos para a faixa etária do paciente e considerando suas condições auditivas.\nOs testes verificam habilidades como localização sonora, discriminação, reconhecimento e memória de sons."
        ]
      }
    ]
  },
  {
    "slug": "bera-peate-criancas",
    "title": "BERA / PEATE - Crianças",
    "sinonimia": "BERA / PEATE / Audiometria de tronco cerebral / Audiometria de tronco encefálico / Potencial evocado auditivo de tronco encefálico – Crianças",
    "preparo": [
      "Para efeitos dessas orientações são consideradas crianças os pacientes entre 0 a 11 anos de idade.",
      "SEGUIR AS ORIENTAÇÕES ABAIXO É FUNDAMENTAL PARA CONSEGUIR REALIZAR O PROCEDIMENTO NO SEU FILHO.\nATENÇÃO: A condição ideal para a realização do teste em crianças de 0 a 5 anos é em SONO ESPONTÂNEO.\nPreparo e Orientações",
      "• Para crianças de 0 até 5 anos: de preferência a criança deve estar dormindo para realizar esse procedimento, pois o mesmo sofre interferências em casos de agitação.",
      "• Procure agendar em horários que seja mais fácil colocar a criança para dormir.",
      "• Uma dica é fazer com que a criança durma mais tarde no dia anterior ao exame.",
      "• No dia do procedimento acorde-a mais cedo e evite que a mesma durma no trajeto para Clinica.",
      "• Leve utensílios que possam favorecer o sono e que habitualmente ajudam a tranquilizar a criança.",
      "• Remarque o exame caso no dia ela esteja febril ou com outros sinais de alguma enfermidade aguda.",
      "• Uma avaliação completa através do PEATE pode durar cerca de 30 a 40 minutos (nas condições ideais), podendo ultrapassar este tempo caso surjam artefatos ou alterações nos registros durante os procedimentos.",
      "• Aos pais: procurem estar tranqüilos, sem outras preocupações, para que a criança também esteja tranquila na hora do exame. Evite trazer muitos acompanhantes (no máximo um, além da mãe).",
      "• No dia do exame, não realize nenhum outro procedimento tais como consulta, exames ou vacinas. Isso poderá cansar e irritar a criança.",
      "• A criança deverá estar bem alimentada e com fraldas recentemente trocadas para que sinta maior conforto durante o teste.",
      "• Trazer o Relatório de Alta da Maternidade e a Caderneta de Saúde é muito importante para a identificação de possíveis fatores de risco para deficiência auditiva.",
      "• Trazer resultados de exames auditivos anteriores (mesmo que realizado em outra clínica).",
      "• Informe ao atendente se o bebê ou a criança possui algum diagnóstico prévio ou suspeitoso que requeira cuidados especiais. Exemplos: Autismo, Microcefalia, Síndrome de Down, Epilepsia (convulsões), deficiência física, etc, pois neste caso certamente demandará mais tempo de exame.",
      "Importante",
      "• Por ser um exame eletrofisiológico que depende de muita cooperação por parte da criança, o horário previsto para o atendimento pode não ser exato. Procurem evitar agendamento de outros compromissos no mesmo turno, pois a criança poderá demandar mais tempo que o previsto para a conclusão de todas as etapas do exame.",
      "• É possível que na hora prevista do exame o bebê não esteja em condições ideais para realizá-lo. Por isso, os pais devem vir para a clínica com disponibilidade para permanecer mais tempo que o previsto.",
      "São situações que podem ocorrer",
      "• Na hora do exame o bebê pode estar chorando e necessitar de mais tempo que o previsto para acalmá-lo.",
      "• Durante o procedimento, alguns bebês necessitam de troca de fraldas. Neste caso será encaminhado para o sanitário com fraldário para depois retornar à sala de exame.",
      "• A agenda pode estar atrasada em função de alguma outra criança atendida anteriormente e que demandou cuidados adicionais. Lembre-se: alguns pacientes possuem necessidades especiais, o que também requer cuidados adicionais.",
      "O PEATE/BERA constitui APENAS UMA PARTE da avaliação auditiva\nCaso o paciente tenha realizado o mesmo exame anteriormente ou outros exames auditivos é fundamental trazê-los, pois quanto maior a informação, maior chance de um laudo mais conclusivo e mais completo.",
      "Sobre a colocação dos eletrodos\nPara a realização do PEATE, é necessário fazer uma montagem de eletrodos na cabeça do bebê como se fosse um eletroencefalograma. Os eletrodos são como adesivos que são colados na fronte do bebê e atrás das orelhas após uma limpeza local com álcool ou éter. Após o término do exame, os eletrodos são removidos e é possível que alguns pelinhos da cabeça fiquem aderidos no adesivo e o bebê chore um pouco. Normalmente o desconforto é mínimo e totalmente transitório."
    ],
    "outrasInformacoes": [
      {
        "heading": "Para que serve",
        "paragraphs": [
          "O PEATE é utilizado na criança para pesquisar a integridade do circuito neural que liga o ouvido interno (cóclea) até núcleos do Tronco Encefálico Alto, bem como pesquisar os limiares auditivos da criança. Esta integridade pode estar afetada no caso de crianças com IRDA (Indicadores de Risco para Deficiência Auditiva), como prematuridade extrema, internamento em UTI neonatal por mais de 5 dias, histórico familiar de deficiência auditiva ou infecções durante o período gestacional ou perinatal, etc.",
          "O PEATE é uma complementação e aprofundamento da avaliação do Teste da Orelhinha (Emissões otoacústicas e da audiometria). A duração do exame é maior e exige maior paciência e colaboração por parte dos pais e do bebê."
        ]
      }
    ]
  },
  {
    "slug": "eletrococleografia",
    "title": "Eletrococleografia",
    "sinonimia": "Eletrococleografia",
    "preparo": [
      "• Evite expor-se a sons fortes e usar fones de ouvido (com música) pelo menos 14 horas antes do exame. Caso você trabalhe em ambiente ruidoso, procure realizar o exame após uma boa noite de sono ou logo após uma pausa de descanso no final de semana.",
      "• Não realize atividades físicas pelo menos seis horas antes do exame, pois a tensão muscular poderá prejudicar e lentificar os seus registros.",
      "• Não utilize base ou filtro solar ou hidratantes no rosto no dia do exame.",
      "• Lave o rosto com água e sabão antes de sair de casa. Caso esteja em uso de cosméticos clareadores da pele ou ácidos, por favor informe ao profissional executante e traga na bolsa o seu protetor solar para aplicar após o procedimento.",
      "• Traga no dia do exame a sua audiometria mais recente. Ela é IMPRESCINDÍVEL para a programação do teste e para a interpretação dos resultados deste exame. Sem a audiometria não há como concluir o laudo (resultado)."
    ],
    "outrasInformacoes": [
      {
        "heading": "O que é?",
        "paragraphs": [
          "É um exame realizado para avaliar pacientes com vertigens recorrentes associadas ou não a sintomas auditivos. Ele avalia o Potencial de ação do VIII nervo craniano que liga o labirinto ao Tronco Encefálico e avalia também o potencial elétrico do líquido que preenche o labirinto (endolinfa).",
          "O equipamento utilizado no NOOBA (eletrodo peri-timpânico – TM wick®) admite como protocolo a realização do exame em crianças a partir de 12 anos."
        ]
      }
    ]
  },
  {
    "slug": "endoscopia-nasal",
    "title": "Endoscopia nasal",
    "sinonimia": "Endoscopia nasal / Fibronasofaringoscopia / Video endoscopia naso-sinusal / Vídeolaringoscopia / Laringoscopia direta / Vídeo Laringo Estroboscopia Rígido",
    "preparo": [
      "• Evitar vir fazer o exame com o estômago cheio de alimento. Por isso recomendamos que esteja sem comer há pelo menos duas horas. E que no dia do exame dê preferência a ingerir alimentos leves.",
      "• É imprescindível trazer uma mídia de DVD do tipo + R ou – R para que o exame seja gravado.",
      "• Qual a importância de gravar o DVD – justificativas"
    ],
    "outrasInformacoes": [
      {
        "heading": "Conceito e objetivos dos exames",
        "paragraphs": [
          "É um exame realizado para visualizar as estruturas anatômicas do nariz (Vídeo-endoscopia nasal); a garganta e as pregas vocais (Vídeolaringoscopia e Vídeo-laringo-estroboscopia) com mais riqueza de detalhes, podendo identificar com mais precisão e precocidade um processo inflamatório e/ou infeccioso (rino-sinusite), um processo obstrutivo (hipertrofia de cornetos, desvio septal, hipertrofia de adenoides, etc), ou identificar pontos sangrantes (epistaxes) ou processos tumorais benignos ou malignos (câncer de rinofaringe ou laringe).",
          "A Vídeo-laringo-estroboscopia avalia com muito mais precisão as pregas vocais , pois uma fonte de luz especial (luz estroboscópica) possibilita avaliar detalhadamente o mecanismo de vibração das mesmas, podendo identificar alterações estruturais mínimas que causam rouquidão e que podem passar despercebidas na Vídeolaringoscopia convencional.",
          "Conforme recomendação do CFM e ANVISA, apenas o laudo descritivo deste exame encontra-se armazenado no prontuário eletrônico de cada paciente. Após a entrega dos laudos, a clínica não realiza o armazenamento de imagens ou vídeos referentes ao exame realizado."
        ]
      }
    ]
  },
  {
    "slug": "otoemissoes-acusticas-adultos",
    "title": "Otoemissões Acústicas - Adultos",
    "sinonimia": "Otoemissões acústicas / OEA / Emissões otoacústicas – Adultos",
    "preparo": [
      "Orientações e Preparo\nEvite expor-se a sons fortes e usar fones de ouvido (com música) pelo menos 14 horas antes do exame.",
      "Caso você trabalhe em ambiente ruidoso, procure realizar o exame após uma boa noite de sono ou logo após uma pausa de descanso no final de semana.",
      "Traga no dia do exame a sua audiometria mais recente. Ela é fundamental para a interpretação dos resultados deste exame"
    ],
    "outrasInformacoes": [
      {
        "heading": "Para que serve",
        "paragraphs": [
          "O exame de OEA serve para averiguar a integridade das células ciliares externas (CCE), responsáveis pela captação primária e transmissão elétrica da informação auditiva dentro do ouvido interno.",
          "Muitas alterações auditivas iniciam na região das CCE, que podem apresentar disfunção mesmo antes da perda auditiva se manifestar na audiometria.",
          "Sendo assim, é um exame fundamental para identificar precocemente lesões ou disfunções no ouvido interno.",
          "Consiste na colocação de um fone no conduto auditivo externo, que emitirá sons e captará o registro do funcionamento destas células."
        ]
      }
    ]
  },
  {
    "slug": "otoemissoes-acusticas-criancas",
    "title": "Otoemissões Acústicas – Crianças",
    "sinonimia": "Otoemissões Acústicas / Teste da orelhinha / OEA – Crianças",
    "preparo": [
      "SEGUIR AS ORIENTAÇÕES ABAIXO É FUNDAMENTAL PARA CONSEGUIR REALIZAR O PROCEDIMENTO NO SEU FILHO\nA condição ideal para a realização do teste é com a criança em SONO ESPONTÂNEO",
      "Preparo e Orientações\nPara crianças de 0 até 5 anos: de preferência a criança deve estar dormindo para realizar esse procedimento, pois o mesmo sofre interferências em casos de agitação.",
      "• Procure agendar em horários que seja mais fácil colocar a criança para dormir.",
      "• Uma dica é fazer com que a criança durma mais tarde no dia anterior ao exame.",
      "• No dia do procedimento acorde-a mais cedo e evite que a mesma durma no trajeto para Clinica.",
      "• Leve utensílios que possam favorecer o sono e que habitualmente ajudam a tranquilizar a criança.",
      "• Remarque o exame caso no dia ela esteja febril ou com outros sinais de alguma enfermidade aguda.",
      "Aos pais:",
      "• Procurem estar tranqüilos, sem outras preocupações, para que a criança também esteja tranqüila na hora do exame. Evite trazer muitos acompanhantes (no máximo um, além da mãe).",
      "• No dia do exame, não realize nenhum outro procedimento tais como consulta, exames ou vacinas. Isso poderá cansar e irritar a criança.",
      "• A criança deverá estar bem alimentada e com fraldas recentemente trocadas para que sinta maior conforto durante o teste.",
      "• Trazer o Relatório de Alta da Maternidade e a Caderneta de Saúde é muito importante para a identificação de possíveis fatores de risco para deficiência auditiva.",
      "• Trazer resultados de exames auditivos anteriores (caso tenha feito algum na maternidade ou em outra clínica).",
      "É possível que na hora prevista do exame o bebê não esteja em condições ideais para realizá-lo. Por isso, os pais devem vir para a clínica com disponibilidade para permanecer mais tempo que o previsto.",
      "O Teste da Orelhinha é o primeiro exame que o bebê deve fazer para avaliação da sua audição. A perda auditiva tem uma prevalência maior que as doenças identificadas pelo Teste do Pezinho, e por isso é um exame obrigatório por Lei para todos os bebês e deve ser realizado assim que nascem."
    ],
    "outrasInformacoes": [
      {
        "heading": "Para que serve",
        "paragraphs": [
          "O exame de OEA serve para averiguar a integridade das células ciliares externas (CCE), responsáveis pela captação primária e transmissão elétrica da informação auditiva dentro do ouvido interno. Sendo assim, é um exame fundamental para identificar, de forma rápida, o funcionamento do ouvido interno (Cóclea) – por isso o nome Triagem. Consiste na colocação de um fone no conduto auditivo externo, que emitirá sons e captará o registro do funcionamento destas células."
        ]
      },
      {
        "heading": "São situações que podem ocorrer",
        "paragraphs": [
          "• Na hora do exame o bebê pode estar chorando e necessitar de mais tempo que o previsto para acalmá-lo.",
          "• Durante o procedimento, alguns bebês necessitam de troca de fraldas. Neste caso será encaminhado para o sanitário com fraldário para depois retornar à sala de exame.",
          "• A agenda pode estar atrasada em função de alguma outra criança atendida anteriormente e que demandou cuidados adicionais.",
          "• Lembre-se: alguns pacientes possuem necessidades especiais, o que também requer cuidados adicionais."
        ]
      }
    ]
  },
  {
    "slug": "peate-adultos",
    "title": "PEATE - Adultos",
    "sinonimia": "PEATE / Audiometria de tronco cerebral / Audiometria de tronco encefálico / Potencial evocado auditivo de tronco encefálico / Pesquisa de condução nervosa / BERA – Adultos",
    "preparo": [
      "Evite expor-se a sons fortes e usar fones de ouvido (com música) pelo menos 14 horas antes do exame. Caso você trabalhe em ambiente ruidoso, procure realizar o exame após uma boa noite de sono ou logo após uma pausa de descanso no final de semana.",
      "Não realize atividades físicas pelo menos seis horas antes do exame, pois a tensão muscular poderá prejudicar e lentificar os seus registros.",
      "Não utilize base ou filtro solar ou hidratantes no rosto no dia do exame.",
      "Lave o rosto com água e sabão antes de sair de casa. Caso esteja em uso de cosméticos clareadores da pele ou ácidos, por favor informe ao profissional executante e traga na bolsa seu protetor solar para aplicar após o procedimento.",
      "Traga no dia do exame a sua audiometria mais recente. Ela é IMPRESCINDÍVEL para a programação do teste e para a interpretação dos resultados deste exame. Sem a audiometria não há como concluir o laudo (resultado)."
    ],
    "outrasInformacoes": [
      {
        "heading": "Para que serve",
        "paragraphs": [
          "O PEATE é utilizado no adulto para pesquisar a integridade do circuito neural que liga o ouvido interno (cóclea) até núcleos do Tronco Encefálico",
          "Alto. Esta integridade pode estar afetada por tumores, isquemias (acidente vascular encefálico), doenças degenerativas (escleroses), malformações vasculares, etc.",
          "Os sintomas geralmente são perda auditiva, zumbido, tonturas e/ou sensação de ouvido tampado"
        ]
      }
    ]
  },
  {
    "slug": "polissonografia",
    "title": "Polissonografia",
    "sinonimia": "Polissonografia",
    "preparo": [
      "A polissonografia é um exame não invasivo feito enquanto o paciente está dormindo para avaliar a qualidade do sono e na investigação dos distúrbios respiratórios. É indicado principalmente para pessoas que apresentam sonolência excessiva, roncos, cansaço excessivo, mau-humor e noites mal dormidas frequentes.",
      "Como é feito:\nO paciente irá comparecer à Clínica para retirar o kit de estudo do sono. O exame é feito por meio de um dispositivo pequeno com os seguintes acessórios:",
      "• Cânula no nariz para avaliar a respiração e o ronco;",
      "• Faixa no tórax voltada para o registro dos movimentos da respiração;",
      "• Sensor no dedo capaz de verificar o nível de oxigênio e a frequência cardíaca.",
      "Por causa da simplicidade do dispositivo portátil, o mesmo pode ser montado pelo próprio paciente, que após realizar o monitoramento, tem os dados gravados e um laudo é providenciado por um médico especialista em Sono. A pessoa deve manter a sua rotina e dieta normalmente, ou seja, não há uma orientação específica em relação ao preparo.",
      "Da mesma maneira que não precisa suspender o uso de medicamentos diários, com exceção de uma recomendação prévia do médico solicitante."
    ],
    "outrasInformacoes": [
      {
        "heading": "Orientações para o exame:",
        "paragraphs": [
          "• Evitar cochilos durante o dia;",
          "• Evitar o consumo de bebidas alcoólicas no dia do exame;",
          "• Fazer refeições leves;",
          "• Manter a rotina noturna normalmente, o que inclui o horário de deitar, o ambiente e a iluminação iguais aos hábitos diários;",
          "• Não ingerir cafeína após às 18 horas na data em que for fazer a polissonografia;",
          "• Caso esteja gripado ou resfriado, o exame deverá ser reagendado."
        ]
      }
    ]
  },
  {
    "slug": "reabilitacao-vestibular",
    "title": "Reabilitação Vestibular",
    "sinonimia": "Reabilitação Vestibular",
    "preparo": [
      "A reabilitação vestibular é segura, não invasiva e os exercícios são ajustados de acordo com a causa dos sintomas e a condição individual de cada paciente.",
      "É uma alternativa eficaz principalmente em casos como labirintite, neuronite vestibular, doença de Ménière, VPPB (Vertigem Posicional Paroxística Benigna), entre outros distúrbios do labirinto"
    ],
    "outrasInformacoes": [
      {
        "heading": "O que é?",
        "paragraphs": [
          "A Reabilitação Vestibular é uma forma de tratamento terapêutico indicada para pessoas que sofrem com tonturas, vertigens, desequilíbrio e outras alterações relacionadas ao sistema vestibular — responsável pelo controle do equilíbrio corporal.",
          "Ela consiste em um conjunto de exercícios personalizados, elaborados por profissionais especializados (normalmente fisioterapeutas ou fonoaudiólogos), com o objetivo de estimular o cérebro a compensar e se adaptar às falhas do sistema vestibular."
        ]
      },
      {
        "heading": "Para que serve:",
        "paragraphs": [
          "•    Reduzir ou eliminar a tontura e vertigem\n•    Melhorar o equilíbrio e a coordenação motora\n•    Diminuir o risco de quedas\n•    Aumentar a confiança nos movimentos diários\n•    Melhorar a qualidade de vida"
        ]
      }
    ]
  },
  {
    "slug": "teste-do-impulso-cefalico-vhit",
    "title": "Teste do impulso cefálico \"VHIT\"",
    "sinonimia": "Teste do impulso cefálico (video head impulse test VHIT)",
    "preparo": [
      "Preparo e Orientações",
      "• Não usar nenhum tipo de maquiagem nos olhos.",
      "• Não utilizar lentes de contato no dia do exame.",
      "• Não usar na face: base, pó compacto, filtro solar ou similar.",
      "• O exame não tem dieta preparatória e nem restrições de atividade física e pode ser realizado na fase aguda, ou seja, na crise, na fase crítica.",
      "• Nosso protocolo admite a realização em pacientes a partir de 5 anos de idade.",
      "• A presença do acompanhante é opcional para adultos e obrigatório para crianças"
    ],
    "outrasInformacoes": [
      {
        "heading": "O que é e para que serve.",
        "paragraphs": [
          "É um teste passivo de vídeo-oculografia com alta sensibilidade para diagnosticar lesões vestibulares periféricas. Sua realização está especialmente indicada nos casos de vertigem aguda, quando é fundamental a diferenciação entre perda vestibular periférica e lesão do sistema nervoso central.",
          "A partir do surgimento deste equipamento, tornou-se mais fácil, prático e eficaz para o otoneurologista a avaliação do sistema vestibular e, além disso, é o primeiro exame a testar todos os seis canais semicirculares do labirinto humano.",
          "O exame é bem tolerado podendo ser realizado durante uma crise de tontura/vertigem."
        ]
      }
    ]
  },
  {
    "slug": "vecto",
    "title": "VECTO",
    "sinonimia": "Vecto / Otoneurológico / Testes Vestibulares / Vectoeletronistagmografia",
    "preparo": [
      "OBS: ESTE EXAME PODE PROVOCAR TONTURA TRANSITÓRIA, PORTANTO RECOMENDA-SE QUE PACIENTES ACIMA DE 65 ANOS COMPAREÇAM COM UM ACOMPANHANTE.\nMedicamentos\nRECOMENDA-SE SUSPENDER 48 HORAS ANTES:",
      "Antivertiginosos – REMÉDIOS PARA TONTURA",
      "Exemplos.: cinarizina (Stugeron), flunarizina (Vertix ou Vertizine), dimenidrinato (Dramin), meclizina (Meclin), clonazepam* (Rivotril).",
      "Atenção: Betaistina (Labirin, Betadine, Betaserc ou similares) não necessita de suspensão;",
      "* Caso o clonazepam (Rivotril) esteja prescrito pelo médico assistente com objetivo de modular ansiedade e/ou insônia, favor ler com atenção a recomendação abaixo",
      "Recomendamos NÃO SUSPENDER",
      "medicamentos de uso contínuo para tratamento de doenças cardíacas, remédios para controle da hipertensão arterial (PRESSÃO ALTA), diabetes e epilepsias, contraceptivos orais ou injetáveis (anticoncepcional), quimioterápicos (medicações para controle de tumores), remédios para controle de doenças neurológicas graves (ansiolíticos, remédios para dormir, anticonvulsivantes, neurolépticos, etc), doenças psiquiátricas (antidepressivos, drogas psicoativas, etc).",
      "Alimentação e hábitos\n48 horas antes do exame, procure evitar ou reduzir o consumo de alimentos que contenham cafeína ou estimulantes, como café, café descafeinado, chá mate, chá verde, chá preto, chocolate, achocolatados, guaraná em pó, refrigerantes à base de cola. Considera-se como consumo moderado a quantidade de até 3 xícaras pequenas de café por dia.",
      "• Evite o consumo de bebidas alcoólicas no dia anterior ao exame.",
      "• No dia do exame: Fazer uma alimentação leve até duas horas antes do procedimento. ATENÇÃO! NÃO VIR EM JEJUM."
    ]
  },
  {
    "slug": "vemp-potencial-miogenico-evocado-vestibular",
    "title": "VEMP – Potencial Miogênico Evocado Vestibular",
    "sinonimia": "VEMP – Potencial Miogênico Evocado Vestibular",
    "preparo": [
      "O exame é realizado com pedido médico (com CRM).\nIndicado para pacientes a partir de 7 anos.",
      "Evite realizar o exame se estiver com torcicolo, dor cervical ou muscular no dia agendado, pois o teste exige movimentação do pescoço.",
      "É obrigatório trazer Audiometria Tonal e Impedanciometria recentes (de até 3 meses).",
      "Caso não possua exames atualizados, será necessário apresentar novo pedido médico ou realizar consulta com um otorrinolaringologista para atualização.",
      "Compareça com o rosto e pescoço limpos, sem maquiagem, cremes ou protetor solar."
    ]
  },
  {
    "slug": "videoendoscopia-da-degluticao",
    "title": "Videoendoscopia da deglutição",
    "sinonimia": "Videoendoscopia da deglutição",
    "preparo": [
      "O que é e para que serve:\nA Videoendoscopia da deglutição (VED) é um exame endoscópico realizado pelo Otorrinolaringologista para avaliar a segurança na alimentação.",
      "Uma alimentação segura é aquela que ocorre de forma confortável e não oferece risco de aspiração do alimento. Pacientes com engasgos, “bolo” na garganta, tosse crônica ou tosse ao se alimentar ou mesmo que apresente qualquer dificuldade para deglutir são candidatos para realização do exame.",
      "A VED tem como finalidade determinar a causa do sintoma e seu tratamento, definindo a melhor forma para alimentar o paciente.",
      "O exame também é realizado em pacientes com alimentação via sondas, ajudando a determinar o melhor momento para um retorno à alimentação oral, quando possível."
    ],
    "outrasInformacoes": [
      {
        "heading": "Atenção para o preparo:",
        "paragraphs": [
          "• Realizamos o exame a partir de 10 anos de idade;",
          "• O exame realizado na posição sentada;",
          "• O paciente deve estar lúcido e com desejo de se alimentar (depende da colaboração);",
          "• O exame não é realizado em paciente acamado ou hospitalizado;",
          "• O paciente deverá estar sem comer há pelo menos duas (02) horas;",
          "• É obrigatória a presença do acompanhante ou responsável",
          "• No caso do paciente apresentar dificuldade para engolir comprimidos ou cápsulas, o exame deverá ser agendado próximo ao horário de tomada do(s) medicamento(s). Neste caso recomendamos que o paciente traga os seus medicamentos para serem tomados durante o exame"
        ]
      }
    ]
  }
]
