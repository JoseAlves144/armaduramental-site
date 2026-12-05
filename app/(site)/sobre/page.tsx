import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { requireFullSite } from "@/lib/site/guards";
import { site } from "@/lib/site/config";
import { TextPage } from "../_components/TextPage";

export const metadata: Metadata = {
  title: "Sobre",
  description:
    "A Armadura Mental ensina disciplina com método, ciência e ferramentas, não com frases de efeito. Conheça a filosofia e quem está por trás.",
  alternates: { canonical: "/sobre" },
};

/** Sobre (S-30), versão mínima: manifesto da Plataforma de Marca + quem está por trás. */
export default function AboutPage() {
  requireFullSite();
  return (
    <TextPage
      eyebrow="Sobre"
      title={site.tagline}
      lead="Disciplina não é um traço de personalidade. É um sistema, e sistemas se constroem."
      after={
        <div className="flex flex-wrap gap-3">
          <Button href="/comece" size="lg">
            Começar o Protocolo de 30 dias
          </Button>
          <Button href={site.social.instagram} variant="secondary" size="lg">
            Acompanhar no Instagram
          </Button>
        </div>
      }
    >
      <h2 id="manifesto">Manifesto</h2>
      <p>
        A disciplina é uma armadura. Ela não nasce pronta: é forjada peça por peça, todos os dias. Cada hábito é uma
        placa. Cada dia cumprido é uma camada a mais.
      </p>
      <p>
        Combatemos a cultura do pico de motivação: as resoluções de janeiro, as rotinas impossíveis que duram uma
        semana, a ideia de que falhar um dia significa recomeçar do zero. A tese é simples: consistência vence
        intensidade, e o sistema vence a força de vontade.
      </p>

      <h2 id="como">Como trabalhamos</h2>
      <ul>
        <li>
          <strong>Método, não motivação.</strong> Cada texto termina com uma ação para hoje.
        </li>
        <li>
          <strong>Ciência com fonte.</strong> Todo número citado tem um estudo verificado por trás, com link.
        </li>
        <li>
          <strong>Progresso visível.</strong> Pequeno, diário e mensurável, como subir de nível num jogo.
        </li>
        <li>
          <strong>Falhar faz parte do sistema.</strong> Sem culpa e sem vergonha: o que importa é o recomeço rápido.
        </li>
      </ul>

      <h2 id="quem">Quem está por trás</h2>
      <p>
        A Armadura Mental é criada por Jose Alves, que escreve os artigos e está construindo em público o aplicativo da
        marca: um app de hábitos em que a sua armadura evolui junto com a sua disciplina. Os bastidores, os erros e os
        números reais aparecem no Instagram.
      </p>
    </TextPage>
  );
}
