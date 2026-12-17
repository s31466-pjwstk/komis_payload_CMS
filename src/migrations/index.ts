import * as migration_20261213_184306 from './20261213_184306';
import * as migration_20261217_205430 from './20261217_205430';
import * as migration_20261217_212729 from './20261217_212729';

export const migrations = [
  {
    up: migration_20261213_184306.up,
    down: migration_20261213_184306.down,
    name: '20261213_184306',
  },
  {
    up: migration_20261217_205430.up,
    down: migration_20261217_205430.down,
    name: '20261217_205430',
  },
  {
    up: migration_20261217_212729.up,
    down: migration_20261217_212729.down,
    name: '20261217_212729'
  },
];
