// Dimensões e ritmos do mundo. Tudo em tiles (TILE px) salvo indicação em contrário.
import { TILE } from '../art/api';
import type { CoreLayout } from './api';

export { TILE };

/** Largura de uma coluna da Torre (Coluna 0 = Hall/Elevador, Coluna 1 = Sala do Andar). */
export const COL_W = 16;
/** Número fixo de colunas da Torre dos Vingadores. */
export const TOWER_COLS = 2;
/** Total de andares da Torre (0 = Térreo Lounge .. 5 = Cobertura Stark). */
export const TOWER_FLOORS = 6;

/** Altura de uma sala: 2 linhas de face da parede norte + 9 de piso + 1 de parede sul. */
export const ROOM_H = 12;
/** Altura do hall/corredor frontal de cada andar. */
export const CORRIDOR_H = 3;
/** Altura total de cada andar (sala + hall). */
export const FLOOR_H = ROOM_H + CORRIDOR_H;

let coreLayout: CoreLayout = 'full';

export function setCoreLayout(layout: CoreLayout): void {
  coreLayout = layout;
}

export function getCoreLayout(): CoreLayout {
  return coreLayout;
}

/** Coluna 0 é reservada para o núcleo vertical (elevadores/escadas de cada andar). */
export function coreCols(): number {
  return 1;
}

export const NORTH_Y = 0;
export const CORRIDOR_Y = ROOM_H;
export const SOUTH_Y = ROOM_H + CORRIDOR_H;
/** Altura total do prédio: 6 andares empilhados (90 tiles). */
export const BUILDING_H = TOWER_FLOORS * FLOOR_H;

/** Primeira coluna (local) da porta de 2 tiles das salas. */
export const DOOR_X = 7;
export const DOOR_W = 2;

/** Margens de área externa ao redor da Torre (tiles). */
export const EXT_WEST = 16;
export const EXT_EAST = 16;
export const EXT_NORTH = 14;
export const EXT_SOUTH = 16;

/** Velocidades em px de mundo por segundo. */
export const WALK_SPEED = 3.2 * TILE;
export const RUN_SPEED = 6 * TILE;

/** Deslocamento dos pés dentro do tile em que o personagem está em pé. */
export const FOOT_DX = TILE / 2;
export const FOOT_DY = 11;

/** Zoom permitido (pixels CSS por pixel de mundo). */
export const ZOOM_MIN = 1;
export const ZOOM_MAX = 6;

/** Duração das animações de sala (ms). */
export const BUILD_MS = 2600;
export const DISMANTLE_MS = 2200;
export const DISMANTLE_DELAY_MS = 1500;
export const COMPACT_DELAY_MS = 1200;
export const MISSING_DEBOUNCE_MS = 3000;
