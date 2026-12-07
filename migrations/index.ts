import * as migration_20261204_125029_inicial from "./20261204_125029_inicial";
import * as migration_20261205_111858_s3_newsletter from "./20261205_111858_s3_newsletter";
import * as migration_20261206_090000_conteudo_inicial from "./20261206_090000_conteudo_inicial";
import * as migration_20261207_103832_s4_biblioteca from "./20261207_103832_s4_biblioteca";
import * as migration_20261207_110000_livros_iniciais from "./20261207_110000_livros_iniciais";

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
];
