import * as migration_20261204_125029_inicial from "./20261204_125029_inicial";

export const migrations = [
  {
    up: migration_20261204_125029_inicial.up,
    down: migration_20261204_125029_inicial.down,
    name: "20261204_125029_inicial",
  },
];
