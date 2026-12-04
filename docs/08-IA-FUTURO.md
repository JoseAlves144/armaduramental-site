# 08 · Inteligência Artificial: planejada na arquitetura, implementada quando fizer sentido

> versão: v1 · status: PROPOSTA · 2026-12-04
> Regra: só implementar quando houver conteúdo e usuários suficientes para a IA ser melhor que uma lista
> bem curada. Com menos de ~50 artigos, "recomendação inteligente" é pior que "relacionados por categoria".

| #    | Funcionalidade                                                                                                            | O que já fica pronto agora                                             | Gatilho para implementar                         |
| ---- | ------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------- | ------------------------------------------------ |
| IA-1 | **Busca semântica** ("como parar de procrastinar" encontra o artigo sobre intenções de implementação)                     | Campo `embedding` reservado; busca atrás da interface `SearchProvider` | ≥ 50 artigos                                     |
| IA-2 | **Recomendação personalizada** de artigos/livros                                                                          | `ReadingHistory`/`SavedItem` no schema; eventos de leitura anônimos    | Área de membros ativa                            |
| IA-3 | **Gerador de plano de hábitos** ("quero ler mais e treinar 3×/semana" → plano de 30 dias com missões)                     | Formato de missão igual ao do app (atributo, frequência, dia mínimo)   | Após o Protocolo 2027 ter dados de quem concluiu |
| IA-4 | **Assistente da Armadura** (perguntas respondidas **só** com base nos artigos e nas referências verificadas, com citação) | Conteúdo estruturado + referências com ID                              | ≥ 50 artigos + premium                           |
| IA-5 | Resumo automático e FAQ sugerido no admin (o autor revisa)                                                                | Campo `faq` e `excerpt` já existem                                     | Quando o volume de publicação justificar         |
| IA-6 | Exportar plano gerado para o app (deep link)                                                                              | API `/api/app/v1` planejada                                            | App publicado na Play Store                      |

## Princípios

1. **Fundamentada:** respostas citam artigos e referências da lista verificada; sem fonte, a IA diz que não
   sabe. Coerente com a regra da marca de nunca inventar estudo.
2. **Não é coach:** a IA segue a mesma voz e a mesma lista proibida.
3. **Privacidade:** nada de dados de saúde ou da área privada do app enviados a modelo externo. Histórico
   de leitura só com membro logado e consentimento.
4. **Custo controlado:** cache de respostas, limite por usuário, recurso premium quando o custo for
   relevante.

Tecnologia prevista: `pgvector` no mesmo Postgres (sem banco extra) + API de modelo de linguagem atrás da
interface `AiProvider` (o fornecedor pode mudar sem reescrever features).
