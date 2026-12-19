import * as migration_20261204_125029_inicial from "./20261204_125029_inicial";
import * as migration_20261205_111858_s3_newsletter from "./20261205_111858_s3_newsletter";
import * as migration_20261206_090000_conteudo_inicial from "./20261206_090000_conteudo_inicial";
import * as migration_20261207_103832_s4_biblioteca from "./20261207_103832_s4_biblioteca";
import * as migration_20261207_110000_livros_iniciais from "./20261207_110000_livros_iniciais";
import * as migration_20261209_213510_s5_app_contato from "./20261209_213510_s5_app_contato";
import * as migration_20261209_220000_app_inicial from "./20261209_220000_app_inicial";
import * as migration_20261212_101513_s6_arquivo_carta from "./20261212_101513_s6_arquivo_carta";
import * as migration_20261212_104300_referencia_e11 from "./20261212_104300_referencia_e11";
import * as migration_20261212_120000_artigos_janeiro from "./20261212_120000_artigos_janeiro";
import * as migration_20261212_130000_artigos_fevereiro from "./20261212_130000_artigos_fevereiro";
import * as migration_20261213_100000_roadmap_e22 from "./20261213_100000_roadmap_e22";
import * as migration_20261213_140000_roadmap_e20 from "./20261213_140000_roadmap_e20";
import * as migration_20261216_100000_cartas_iniciais from "./20261216_100000_cartas_iniciais";
import * as migration_20261216_200000_cartas_lote_2 from "./20261216_200000_cartas_lote_2";
import * as migration_20261219_150000_roadmap_e21 from "./20261219_150000_roadmap_e21";

export const migrations = [
  {
    up: migration_20261204_125029_inicial.up,
    down: migration_20261204_125029_inicial.down,
    name: "20261204_125029_inicial",
  },
  {
    up: migration_20261205_111858_s3_newsletter.up,
    down: migration_20261205_111858_s3_newsletter.down,
    name: "20261205_111858_s3_newsletter",
  },
  {
    up: migration_20261206_090000_conteudo_inicial.up,
    down: migration_20261206_090000_conteudo_inicial.down,
    name: "20261206_090000_conteudo_inicial",
  },
  {
    up: migration_20261207_103832_s4_biblioteca.up,
    down: migration_20261207_103832_s4_biblioteca.down,
    name: "20261207_103832_s4_biblioteca",
  },
  {
    up: migration_20261207_110000_livros_iniciais.up,
    down: migration_20261207_110000_livros_iniciais.down,
    name: "20261207_110000_livros_iniciais",
  },
  {
    up: migration_20261209_213510_s5_app_contato.up,
    down: migration_20261209_213510_s5_app_contato.down,
    name: "20261209_213510_s5_app_contato",
  },
  {
    up: migration_20261209_220000_app_inicial.up,
    down: migration_20261209_220000_app_inicial.down,
    name: "20261209_220000_app_inicial",
  },
  {
    up: migration_20261212_101513_s6_arquivo_carta.up,
    down: migration_20261212_101513_s6_arquivo_carta.down,
    name: "20261212_101513_s6_arquivo_carta",
  },
  {
    up: migration_20261212_104300_referencia_e11.up,
    down: migration_20261212_104300_referencia_e11.down,
    name: "20261212_104300_referencia_e11",
  },
  {
    up: migration_20261212_120000_artigos_janeiro.up,
    down: migration_20261212_120000_artigos_janeiro.down,
    name: "20261212_120000_artigos_janeiro",
  },
  {
    up: migration_20261212_130000_artigos_fevereiro.up,
    down: migration_20261212_130000_artigos_fevereiro.down,
    name: "20261212_130000_artigos_fevereiro",
  },
  {
    up: migration_20261213_100000_roadmap_e22.up,
    down: migration_20261213_100000_roadmap_e22.down,
    name: "20261213_100000_roadmap_e22",
  },
  {
    up: migration_20261213_140000_roadmap_e20.up,
    down: migration_20261213_140000_roadmap_e20.down,
    name: "20261213_140000_roadmap_e20",
  },
  {
    up: migration_20261216_100000_cartas_iniciais.up,
    down: migration_20261216_100000_cartas_iniciais.down,
    name: "20261216_100000_cartas_iniciais",
  },
  {
    up: migration_20261216_200000_cartas_lote_2.up,
    down: migration_20261216_200000_cartas_lote_2.down,
    name: "20261216_200000_cartas_lote_2",
  },
  {
    up: migration_20261219_150000_roadmap_e21.up,
    down: migration_20261219_150000_roadmap_e21.down,
    name: "20261219_150000_roadmap_e21",
  },
];
