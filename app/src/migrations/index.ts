import * as migration_20261204_193102_initial from './20261204_193102_initial';

export const migrations = [
  {
    up: migration_20261204_193102_initial.up,
    down: migration_20261204_193102_initial.down,
    name: '20261204_193102_initial'
  },
];
