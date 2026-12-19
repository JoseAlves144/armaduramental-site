import type { Attribute } from "@/types/attribute";

/**
 * Conteúdo inicial da página do app (S5). Recursos entram como RASCUNHO na produção; o autor revisa e publica.
 *
 * Fatos conferidos no código do app (ArmaduraMental/, versão 1.1.0-beta3, 09/12/2026):
 * - permissões: notificações, reiniciar lembretes após ligar o celular, biometria. SEM permissão de internet;
 * - banco SQLCipher com chave no Android Keystore; backup em arquivo cifrado (PBKDF2 + AES-GCM) com senha;
 * - sequência: dia agendado perdido zera a sequência daquele hábito; XP e nível nunca diminuem
 *   (VitalsCalculator: "nada aqui tira XP ou nível"); Descanso do Guerreiro e pausa protegem a sequência;
 * - Android 8.0 ou mais recente (minSdk 26).
 * Itens "Próximo" vêm das sugestões ainda não feitas de docs/16-PROPOSTA-V1.1.md (E15, itens 7 a 9):
 * planejados, não prometidos. O autor confirma no painel.
 */
export interface AppFeatureSeed {
  slug: string;
  name: string;
  description: string;
  stage: "launched" | "building" | "planned";
  attribute?: Attribute;
  homeHighlight?: boolean;
  order: number;
}

export const seedAppFeatures: AppFeatureSeed[] = [
  {
    slug: "atributos",
    name: "8 atributos",
    description:
      "Cada hábito fortalece uma parte de você: Força, Defesa, Espírito, Foco, Agilidade, Resistência, Inteligência e Carisma.",
    stage: "launched",
    homeHighlight: true,
    order: 1,
  },
  {
    slug: "armadura",
    name: "Armadura que evolui",
    description: "Seu brasão muda de rank conforme você sobe de nível. A disciplina fica visível.",
    stage: "launched",
    attribute: "disciplina",
    homeHighlight: true,
    order: 2,
  },
  {
    slug: "falhar-nao-apaga",
    name: "Falhar não apaga o progresso",
    description:
      "Um dia perdido nunca tira XP nem nível. O Descanso do Guerreiro e a pausa (férias, doença) protegem a sequência.",
    stage: "launched",
    attribute: "resistencia",
    homeHighlight: true,
    order: 3,
  },
  {
    slug: "jornada",
    name: "Jornada visível",
    description: "Gráficos por semana, mês e ano e o Calendário de Aventuras mostram cada dia cumprido.",
    stage: "launched",
    order: 4,
  },
  {
    slug: "catalogo",
    name: "Catálogo de missões",
    description: "Mais de 60 missões prontas em 9 categorias para começar sem pensar no que cadastrar.",
    stage: "launched",
    order: 5,
  },
  {
    slug: "lembretes",
    name: "Lembretes que respeitam você",
    description: "Um aviso no horário escolhido, com o botão de concluir na própria notificação.",
    stage: "launched",
    attribute: "foco",
    order: 6,
  },
  {
    slug: "trofeus",
    name: "Sala de troféus",
    description: "Conquistas e títulos desbloqueados pelas pequenas vitórias que se acumulam.",
    stage: "launched",
    order: 7,
  },
  {
    slug: "arena",
    name: "Arena semanal",
    description: "Um chefe por semana, derrotado com a constância dos seus hábitos. Se ele sobreviver, só foge.",
    stage: "launched",
    attribute: "forca",
    order: 8,
  },
  {
    slug: "widget",
    name: "Widget na tela inicial",
    description: "As missões do dia direto na tela do celular, com um toque para concluir.",
    stage: "launched",
    order: 9,
  },
  {
    slug: "area-privada",
    name: "Área privada",
    description: "Hábitos pessoais protegidos pela biometria ou pelo bloqueio de tela do celular.",
    stage: "launched",
    attribute: "defesa",
    order: 10,
  },
  {
    slug: "backup",
    name: "Backup com senha",
    description: "Leve tudo para um celular novo num arquivo criptografado que só a sua senha abre.",
    stage: "launched",
    order: 11,
  },
  {
    slug: "compartilhar",
    name: "Cards para compartilhar",
    description: "Seu personagem, sequência e retrospectiva do ano em imagens para Instagram e WhatsApp.",
    stage: "launched",
    attribute: "carisma",
    order: 12,
  },
  {
    slug: "google-play",
    name: "Chegada à Google Play",
    description: "Teste fechado com a comunidade e, depois, publicação aberta na loja.",
    stage: "building",
    order: 20,
  },
  {
    slug: "ordenar-missoes",
    name: "Ordenar e agrupar missões",
    description: "Arrastar para reordenar e separar por período: manhã, tarde e noite.",
    stage: "launched",
    order: 30,
  },
  {
    slug: "tema-claro",
    name: "Tema claro",
    description: "Escuro (padrão), claro ou seguir o sistema, como no site.",
    stage: "launched",
    order: 31,
  },
  {
    slug: "atalhos",
    name: "Atalhos no ícone",
    description: "Segure o ícone do app para criar uma missão ou ver as de hoje.",
    stage: "launched",
    order: 32,
  },
  {
    slug: "campanhas-epicas",
    name: "Campanhas e missões épicas",
    description: "Desafios de 7, 21 e 30 dias com recompensa exclusiva, e metas grandes divididas em etapas.",
    stage: "launched",
    order: 33,
  },
  {
    slug: "diario-do-guerreiro",
    name: "Diário do Guerreiro",
    description: "Humor, energia e uma nota por dia, com a relação entre as suas missões e como você se sentiu.",
    stage: "launched",
    order: 34,
  },
];

export const seedAppFaq: { question: string; answer: string }[] = [
  {
    question: "Quanto custa?",
    answer:
      "O beta é gratuito. O preço da versão final ainda não está definido: quem está na lista do app fica sabendo antes do lançamento.",
  },
  {
    question: "Funciona no iPhone?",
    answer: "Por enquanto, só no Android (versão 8.0 ou mais recente).",
  },
  {
    question: "Preciso de internet?",
    answer: "Não. O app funciona totalmente sem internet: ele nem pede essa permissão ao celular.",
  },
  {
    question: "Para onde vão os meus dados?",
    answer:
      "Para lugar nenhum. Tudo fica no seu celular, num banco de dados criptografado. Não há conta nem servidor: nem a Armadura Mental tem acesso ao que você registra.",
  },
  {
    question: "E se eu trocar de celular?",
    answer:
      "Use o backup em Ajustes: ele gera um arquivo protegido por uma senha que só você sabe. No celular novo, é só restaurar. Sem a senha, ninguém abre o arquivo.",
  },
  {
    question: "Se eu falhar um dia, perco tudo?",
    answer:
      "Não. Um dia perdido zera só a sequência daquele hábito; XP e nível nunca diminuem. E dá para proteger a sequência com o Descanso do Guerreiro ou pausar uma missão nas férias.",
  },
  {
    question: "Como entro no beta?",
    answer:
      "Entre na lista do app e marque “Quero testar o beta”. O beta é um teste fechado da Google Play: o convite vai para o e-mail da sua conta Google.",
  },
];

/** Capturas que vêm com o site (public/aplicativo/telas): telas reais do app com dados de exemplo. */
export const builtInAppScreens = [
  { file: "dashboard-ready", caption: "Missões de hoje" },
  { file: "character-attributes", caption: "Atributos do personagem" },
  { file: "journey-week", caption: "Jornada e Calendário de Aventuras" },
  { file: "achievements-room", caption: "Sala de troféus" },
  { file: "arena-boss", caption: "Chefe da semana na Arena" },
  { file: "habits-catalog", caption: "Catálogo de missões" },
].map(({ file, caption }) => ({ src: `/aplicativo/telas/${file}.webp`, caption, width: 480, height: 1041 }));
