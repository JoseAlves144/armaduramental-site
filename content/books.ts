import type { Attribute } from "@/types/attribute";

/**
 * Livros iniciais da Biblioteca (S4). Entram como RASCUNHO na produção: o autor revisa, dá a nota e publica.
 * Nota e comentário pessoal ficam vazios de propósito: são opinião do autor, nunca escritos pelo seed.
 * Críticas apoiadas em estudos da lista verificada (lib/references/verified.ts) ou em fatos sobre a obra.
 */
export interface BookSeed {
  slug: string;
  title: string;
  author: string;
  year: number;
  brPublisher?: string;
  theme: string;
  attribute: Attribute;
  audience: string;
  /** Parágrafos separados por linha em branco. */
  summary: string;
  keyLessons: string[];
  caveats: string;
  order: number;
}

export const seedBooks: BookSeed[] = [
  {
    slug: "habitos-atomicos",
    title: "Hábitos Atômicos",
    author: "James Clear",
    year: 2018,
    brPublisher: "Alta Books",
    theme: "identidade e ambiente",
    attribute: "disciplina",
    order: 1,
    audience: "Quem recomeça toda segunda-feira e quer um sistema, não mais força de vontade.",
    summary: `Clear defende que resultados vêm de sistemas, não de metas. Quem quer mudar não precisa de uma grande virada, e sim de pequenas melhorias repetidas, que se acumulam com o tempo.

O livro organiza a mudança em quatro leis: tornar o hábito óbvio, atraente, fácil e satisfatório. Para abandonar um mau hábito, vale o inverso: invisível, sem graça, difícil e insatisfatório.

A ideia mais útil é a do hábito baseado em identidade. Em vez de "quero correr uma prova", pensar "sou uma pessoa que corre". Cada repetição é um voto a favor dessa identidade, e é isso que sustenta o hábito quando a motivação vai embora.`,
    keyLessons: [
      "A meta dá a direção; o sistema decide o resultado. Cuide do que você faz todo dia.",
      "Cada ação é um voto na pessoa que você quer ser: mude a identidade, não só o comportamento.",
      "Desenhe o ambiente: deixe o bom hábito à vista e o mau hábito longe do alcance.",
      'Regra dos dois minutos: comece por uma versão tão pequena que não dá para recusar ("calçar o tênis").',
      "Nunca falhe duas vezes seguidas: um dia perdido é acidente; dois é o começo de outro hábito.",
    ],
    caveats: `"1% melhor por dia vira 37 vezes melhor em um ano" é uma conta ilustrativa, não um dado medido: progresso humano não cresce como juros compostos constantes.

A maior parte do livro se apoia em histórias e casos escolhidos. Algumas técnicas têm boa evidência, como as intenções de implementação do tipo "quando X, farei Y" (Gollwitzer & Sheeran, 2006), mas o livro não separa o que é ciência sólida do que é opinião do autor.

Ponto a favor: ele não promete prazo para formar um hábito. No estudo de Lally e colegas (2010), a automaticidade levou de 18 a 254 dias, com mediana de 66.`,
  },
  {
    slug: "o-poder-do-habito",
    title: "O Poder do Hábito",
    author: "Charles Duhigg",
    year: 2012,
    brPublisher: "Objetiva",
    theme: "deixa, rotina, recompensa",
    attribute: "disciplina",
    order: 2,
    audience: "Quem quer entender por que repete o que não queria repetir.",
    summary: `Duhigg, jornalista, popularizou o "loop do hábito": uma deixa dispara uma rotina, que entrega uma recompensa. Com a repetição, o cérebro passa a antecipar a recompensa assim que a deixa aparece, e o comportamento corre no automático.

A regra de ouro do livro é que um hábito não se apaga, se troca: mantendo a mesma deixa e a mesma recompensa, dá para substituir a rotina. O livro também apresenta os "hábitos-chave", mudanças pequenas que puxam outras, como a ênfase em segurança que transformou a Alcoa.

A segunda metade sai do indivíduo e olha para empresas e movimentos sociais, mostrando como rotinas coletivas moldam organizações inteiras.`,
    keyLessons: [
      "Todo hábito tem deixa, rotina e recompensa. Para mudá-lo, primeiro descubra os três.",
      "Mantenha a deixa e a recompensa e troque só a rotina: é mais fácil do que tentar apagar o hábito.",
      "Anote quando o impulso aparece (lugar, hora, estado emocional, pessoas, ação anterior) para achar a deixa real.",
      "Hábitos-chave, como treinar ou planejar o dia, costumam arrastar outras mudanças junto.",
      "Planeje com antecedência como vai reagir nos momentos difíceis; decidir na hora quase sempre falha.",
    ],
    caveats: `O livro trata a força de vontade como um músculo que se esgota, com base nos estudos de "esgotamento do ego". Uma replicação em 23 laboratórios (Hagger e colegas, 2016) encontrou efeito praticamente nulo, então essa parte deve ser lida com cautela.

É jornalismo, não um livro científico: as histórias são bem contadas, mas foram escolhidas para ilustrar a tese. O "loop do hábito" é uma simplificação útil da neurociência, não uma descrição completa de como o cérebro funciona.`,
  },
  {
    slug: "trabalho-focado",
    title: "Trabalho Focado",
    author: "Cal Newport",
    year: 2016,
    brPublisher: "Alta Books",
    theme: "foco profundo",
    attribute: "foco",
    order: 3,
    audience: "Quem passa o dia ocupado e termina com a sensação de não ter feito o que importa.",
    summary: `Newport separa dois tipos de trabalho. O trabalho focado exige concentração sem distrações e produz algo difícil de copiar. O trabalho superficial (e-mails, mensagens, reuniões de rotina) pode ser feito distraído e cria pouco valor novo.

A tese é que a capacidade de se concentrar está ficando rara justamente quando se torna mais valiosa. Quem treina essa capacidade aprende mais rápido e produz melhor.

O livro propõe quatro regras: trabalhar em blocos protegidos, aceitar o tédio em vez de fugir dele no celular, escolher ferramentas pelo benefício real (e não por medo de perder algo) e reduzir o superficial ao mínimo planejado.`,
    keyLessons: [
      "Reserve blocos fixos na agenda para o trabalho difícil, e trate esses blocos como compromissos.",
      "Trocar de tarefa deixa um resíduo de atenção: parte da mente continua na tarefa anterior.",
      "Treine a concentração: quem pega o celular a cada pausa ensina o cérebro a não tolerar o tédio.",
      "Avalie cada ferramenta pelo que ela traz para os seus objetivos principais, não por qualquer benefício possível.",
      "Defina uma hora para encerrar o dia de trabalho; o descanso faz parte da produtividade.",
    ],
    caveats: `O autor escreve da posição de um professor universitário, com muita autonomia sobre a própria agenda. Em empregos de atendimento, plantão ou chefia direta, bloquear horas inteiras pode não ser possível, e o livro dá pouca ajuda para esses casos.

A mistura de estudos e histórias pessoais é desigual. O custo das interrupções é bem documentado: no estudo de Mark e colegas (2008), quem era interrompido compensava trabalhando mais rápido, mas com mais estresse. Já conselhos como sair das redes sociais por completo são opinião do autor, não conclusão de pesquisa.`,
  },
  {
    slug: "garra",
    title: "Garra",
    author: "Angela Duckworth",
    year: 2016,
    brPublisher: "Intrínseca",
    theme: "perseverança",
    attribute: "resistencia",
    order: 4,
    audience: "Quem desiste quando a novidade acaba e quer entender o que sustenta o longo prazo.",
    summary: `Duckworth, psicóloga, define garra como a combinação de paixão e perseverança por objetivos de longo prazo. Ela estudou cadetes de West Point, finalistas de concursos de soletração e vendedores para entender quem persiste quando fica difícil.

A conta central do livro é que o esforço conta duas vezes: talento vezes esforço gera habilidade, e habilidade vezes esforço gera conquista. Talento sem esforço fica no potencial.

Para a autora, a garra cresce a partir de quatro fontes: interesse, prática deliberada, propósito e esperança. E pode ser cultivada, inclusive em casa, com a "regra da coisa difícil": cada pessoa escolhe uma atividade exigente e não desiste antes de um prazo combinado.`,
    keyLessons: [
      "O esforço conta duas vezes: transforma talento em habilidade e habilidade em resultado.",
      "Interesse raramente nasce pronto: costuma surgir depois de um período de exploração e prática.",
      "Prática deliberada é treinar no limite da sua capacidade, com objetivo claro e retorno imediato.",
      "Ligar o que você faz a um propósito maior que você mesmo sustenta o esforço quando o prazer some.",
      'Regra da coisa difícil: escolha algo exigente e só pare num momento natural, nunca "no dia ruim".',
    ],
    caveats: `A garra virou conceito famoso mais rápido do que a pesquisa conseguiu testá-la. Uma meta-análise de Credé e colegas (2017) concluiu que ela se sobrepõe muito à conscienciosidade, um traço de personalidade já conhecido, e que prevê desempenho de forma apenas modesta.

A mesma análise indica que a perseverança pesa mais do que a constância de interesse. Ou seja: persistir ajuda, mas não há base para ver a garra como o segredo do sucesso. A própria autora reconheceu que o conceito foi exagerado por terceiros.`,
  },
  {
    slug: "meditacoes",
    title: "Meditações",
    author: "Marco Aurélio",
    year: 180,
    theme: "disciplina interior",
    attribute: "espirito",
    order: 5,
    audience: "Quem quer treinar a cabeça para manter a calma e o dever em dias ruins.",
    summary: `Marco Aurélio foi imperador de Roma e escreveu estas notas para si mesmo, em grego, durante campanhas militares, por volta dos anos 170 e 180. Nunca pensou em publicá-las. Por isso o livro não tem a forma de um manual: são lembretes curtos, muitas vezes repetidos, com que ele tentava se corrigir.

Os temas voltam sempre: separar o que depende de nós do que não depende, aceitar a impermanência, tratar bem as pessoas difíceis e cumprir o próprio papel sem esperar aplauso.

É a fonte mais acessível do estoicismo, e uma das mais honestas: quem escreve é alguém que falha, se irrita e recomeça.`,
    keyLessons: [
      "O que perturba você não são os fatos, mas o julgamento que você faz deles. Esse julgamento depende de você.",
      "Prepare a manhã: hoje você vai encontrar gente ingrata e difícil; decida antes como vai agir.",
      "O obstáculo à ação pode virar a própria ação: o que fica no caminho se torna o caminho.",
      "Faça o trabalho de hoje como se fosse o último, sem pressa, sem drama e sem fingimento.",
      "Tudo passa, inclusive você: lembrar disso diminui a vaidade e o medo.",
    ],
    caveats: `São anotações pessoais, não um método. Ler esperando passo a passo frustra, e a repetição cansa se lida de uma vez. Funciona melhor em doses pequenas, um trecho por dia.

Estoicismo não é engolir emoções nem "não sentir nada". A proposta é examinar o julgamento por trás da emoção. Também vale lembrar o contexto: quem escreve é um imperador, com privilégios que tornam alguns conselhos mais fáceis para ele do que para nós.

As traduções variam muito. Prefira uma edição traduzida diretamente do grego.`,
  },
  {
    slug: "em-busca-de-sentido",
    title: "Em Busca de Sentido",
    author: "Viktor Frankl",
    year: 1946,
    brPublisher: "Vozes",
    theme: "propósito",
    attribute: "espirito",
    order: 6,
    audience: "Quem atravessa uma fase difícil e precisa de um motivo, não de uma técnica.",
    summary: `Viktor Frankl, psiquiatra austríaco, sobreviveu a campos de concentração nazistas. A primeira parte do livro relata essa experiência do ponto de vista de um psicólogo: como os prisioneiros reagiam, o que os desumanizava e o que, às vezes, os mantinha de pé.

A observação central é que, mesmo quando quase tudo é tirado de alguém, resta uma liberdade: escolher a atitude diante do que acontece. Quem tinha um motivo para viver (uma pessoa, uma obra por terminar) resistia melhor.

A segunda parte apresenta a logoterapia, a abordagem que Frankl criou: a principal força do ser humano seria a busca de sentido, encontrado no trabalho, no amor e na forma de encarar o sofrimento inevitável.`,
    keyLessons: [
      "Entre o que acontece e a sua resposta existe uma escolha, e ninguém pode tirá-la de você.",
      'Quem tem um "porquê" suporta quase qualquer "como".',
      "O sentido aparece em três lugares: no que você cria, em quem você ama e na atitude diante do que não pode mudar.",
      "Sentido não se procura no abstrato: ele responde ao que a vida pede de você agora.",
      "Sofrimento evitável deve ser evitado; o sentido está em como se encara o que não tem saída.",
    ],
    caveats: `A primeira parte é um testemunho, não uma pesquisa: descreve o que um observador viu, em condições extremas. As conclusões sobre quem sobrevivia não foram medidas, e muita gente com propósito morreu nos campos.

A logoterapia tem bem menos estudos controlados que outras abordagens, como a terapia cognitivo-comportamental. O livro inspira e ajuda a pensar, mas não substitui tratamento em casos de depressão ou trauma.

Cuidado também com a leitura de que "todo sofrimento tem um propósito". O próprio Frankl diz o contrário: o que dá para evitar deve ser evitado.`,
  },
];
