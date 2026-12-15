// Núcleo vertical da Torre dos Vingadores: Recepção + Elevadores no Térreo e Poço de Acesso nos andares superiores.
import type { WallStyle } from '../../art/api';
import { COL_W, FLOOR_H, ROOM_H, TILE, TOWER_FLOORS } from '../constants';
import { AreaBuilder, SEATED_SORT_BIAS } from './builder';
import { floorTopY } from './geometry';
import type { AreaLayout } from './types';

export const RECEPTION_ID = 'core:recepcao';
export const RESTROOM_ID = 'core:banheiros';
export const CAFE_ID = 'core:copa';
export const LOUNGE_ID = 'core:lounge';
export const SHAFT_ID = 'core:poco_elevador';

/** Paredes do núcleo com estética tecnológica S.H.I.E.L.D. / Stark Tower. */
export const CORE_WALLS = {
  reception: { base: '#1e293b', trim: '#38bdf8', pattern: 'wood_panel' } satisfies WallStyle,
  restroom: { base: '#1e293b', trim: '#64748b', pattern: 'tiles' } satisfies WallStyle,
  cafe: { base: '#1e293b', trim: '#38bdf8', pattern: 'plain' } satisfies WallStyle,
  cafeSplash: { base: '#0f172a', trim: '#38bdf8', pattern: 'marble' } satisfies WallStyle,
  lounge: { base: '#27272a', trim: '#f59e0b', pattern: 'plain' } satisfies WallStyle,
  glass: { base: '#bae6fd', trim: '#0284c7', pattern: 'glass' } satisfies WallStyle,
};

/** Centros (em tiles locais) dos dois elevadores na face norte da recepção. */
export const ELEVATOR_CX = [3, 6.5] as const;

/** Recepção principal no Térreo (Coluna 0, Andar 0). */
export function layoutReception(): AreaLayout {
  const groundY = floorTopY(0);
  const b = new AreaBuilder(RECEPTION_ID, 'reception', { x: 0, y: groundY, w: COL_W, h: ROOM_H });
  const wall = CORE_WALLS.reception;
  b.floor('marble', 0, 0, 16, 12, 101);
  b.rug(1.5, 2.2, 6.5, 2.6, '#0284c7', 102);
  b.rug(8.6, 6.4, 5.2, 3.2, '#b91c1c', 103);
  b.face(0.5, 15, wall);
  b.cap(0, 0, 0.5, 12, wall);
  b.cap(15.5, 0, 0.5, 12, wall);

  // Elevadores principais da Torre (entrada e saída dos Vingadores)
  ELEVATOR_CX.forEach((cx, i) => {
    b.wall('elevator', cx, undefined, { order: 0.2 + i * 0.1 });
    const lx = Math.floor(cx - 0.5);
    b.spot('elevator', lx, 2, 'up', { x: b.px(cx), y: b.py(2) + 2, group: `elevator:${i}` });
  });

  b.wall('sign', 11, undefined, { order: 0.9 });
  b.wall('clock', 8.15, undefined, { order: 0.7 });
  b.wall('painting', 14.25, undefined, { order: 0.6 });

  b.furn('plant_tall', 1, 2, 'monstera', { order: 0.2 });
  b.furn('reception_desk', 9, 5, undefined, { order: 0.4 });
  b.furn('plant_small', 12, 5, 'flower', { order: 0.45 });
  b.furn('filing_cabinet', 8, 5, undefined, { order: 0.42 });

  // Área de espera S.H.I.E.L.D.
  b.seat('armchair', 'armchair', 9, 8, 'right', 'right', { order: 0.6 });
  b.furn('coffee_table', 10, 8, undefined, { order: 0.58 });
  b.seat('armchair', 'armchair', 12, 8, 'left', 'left', { order: 0.61 });

  const bench = b.furn('bench', 2, 7, undefined, { order: 0.5 });
  for (let i = 0; i < 2; i++) b.seat('bench', 'bench', 2 + i, 7, 'down', undefined, { noFurniture: true, furnitureId: bench });
  b.furn('water_cooler', 1, 7, undefined, { order: 0.53 });
  b.spot('water', 1, 8, 'up', { dy: -3 });

  // Abertura para o hall do térreo (deixando passagem livre nas colunas 4..11)
  for (const lx of [1, 2, 3, 12, 13, 14]) b.furn('glass_partition', lx, 11, 'h', { order: 0.15 });
  b.walk(1, 2, 14, 10);
  b.spot('talk', 6, 9, 'right', { group: 'talk:recepcao', dx: -1 });
  b.spot('talk', 7, 9, 'left', { group: 'talk:recepcao', dx: 1 });

  const a = b.build();
  a.shade = undefined;
  return a;
}

/** Lounge Shawarma no Térreo (Coluna 1, Andar 0 — onde Vingadores ociosos descansam). */
export function layoutLounge(): AreaLayout {
  const groundY = floorTopY(0);
  const b = new AreaBuilder(LOUNGE_ID, 'lounge', { x: COL_W, y: groundY, w: COL_W, h: ROOM_H });
  const wall = CORE_WALLS.lounge;
  b.floor('wood', 0, 0, 16, 12, 401);
  b.rug(1.5, 3.2, 7, 5.2, '#b91c1c', 402);
  b.rug(9.2, 4.6, 5.6, 4.4, '#f59e0b', 403);

  b.face(0.5, 6.5, wall);
  b.face(10, 5.5, CORE_WALLS.glass);
  b.south(0.5, 15, 11, { ...wall, exterior: true }, [{ lx: 7, w: 3 }]);
  b.cap(0, 0, 0.5, 12, wall);
  b.cap(15.5, 0, 0.5, 12, wall);

  b.walk(1, 2, 14, 10);
  b.area.door = { x: COL_W + 7, y: groundY + 11, w: 3, h: 1 };

  b.wall('tv', 4.5, undefined, { order: 0.4 });
  b.wall('painting', 1.75, undefined, { order: 0.5 });

  // Sofá e poltronas do Lounge Shawarma
  const sofa = b.furn('sofa', 3, 6, 'up', { order: 0.5 });
  for (let i = 0; i < 3; i++) b.seat('sofa', 'sofa', 3 + i, 6, 'up', 'up', { noFurniture: true, furnitureId: sofa });
  b.furn('coffee_table', 3, 4, undefined, { dx: TILE / 2, order: 0.45 });
  b.block(5, 4, 1, 1);
  b.seat('armchair', 'armchair', 2, 4, 'right', 'right', { order: 0.55 });
  b.seat('armchair', 'armchair', 6, 4, 'left', 'left', { order: 0.56 });

  // Mesa de ping-pong e fliperamas
  b.furn('pingpong_table', 10, 6, undefined, { order: 0.4 });
  const ppY = b.py(7) + 5;
  const ppSort = b.py(8) + SEATED_SORT_BIAS;
  b.spot('pingpong', 9, 7, 'right', { x: b.px(10) - 8, y: ppY, group: 'pingpong', sortY: ppSort });
  b.spot('pingpong', 13, 7, 'left', { x: b.px(13) + 8, y: ppY, group: 'pingpong', sortY: ppSort });

  for (const lx of [13, 14]) {
    b.furn('arcade', lx, 2, undefined, { order: 0.3 });
    b.spot('arcade', lx, 3, 'up', { dy: -3 });
  }
  b.furn('bookshelf', 10, 2, undefined, { order: 0.3 });
  b.spot('shelf', 10, 3, 'up', { dx: 8, dy: -2 });

  // Copa integrada (café e lanches rápidos no Lounge)
  b.furn('fridge', 1, 2, undefined, { order: 0.2 });
  b.spot('fridge', 1, 3, 'up', { dy: -3 });
  b.furn('coffee_machine', 6, 2, undefined, { order: 0.24 });
  b.spot('coffee', 6, 3, 'up', { dy: -3 });
  b.furn('vending_machine', 8, 2, undefined, { order: 0.26 });
  b.spot('snack', 8, 3, 'up', { dy: -3 });

  (['red', 'blue', 'yellow'] as const).forEach((c, i) => {
    b.seat('beanbag', 'beanbag', 6 + i * 2, 9, 'down', c, { order: 0.6 + i * 0.02 });
  });
  b.spot('talk', 11, 9, 'right', { group: 'talk:lounge', dx: -1 });
  b.spot('talk', 12, 9, 'left', { group: 'talk:lounge', dx: 1 });
  b.spot('watch', 10, 5, 'down', { group: 'watch:pingpong', dx: 2 });
  b.spot('watch', 12, 5, 'down', { group: 'watch:pingpong', dx: -2 });

  const a = b.build();
  a.shade = undefined;
  return a;
}

/**
 * Núcleo vertical da Torre (Andares 1 a 5 na Coluna 0):
 * Cria o hall de elevadores de cada andar e mantém o eixo vertical (x: 4..9) caminhável no WalkGrid
 * para que os Vingadores possam subir e descer entre todos os andares.
 */
export function layoutTowerShaft(): AreaLayout[] {
  const floors: AreaLayout[] = [];
  const wall = CORE_WALLS.reception;

  for (let f = 1; f < TOWER_FLOORS; f++) {
    const topY = floorTopY(f);
    const b = new AreaBuilder(`${SHAFT_ID}:${f}`, 'reception', { x: 0, y: topY, w: COL_W, h: ROOM_H });
    b.floor('marble', 0, 0, 16, 12, 600 + f);
    b.rug(2, 2.5, 6, 3, '#0284c7', 610 + f);

    b.face(0.5, 15, wall);
    b.cap(0, 0, 0.5, 12, wall);
    b.cap(15.5, 0, 0.5, 12, wall);

    // Portas do elevador no hall de cada andar
    ELEVATOR_CX.forEach((cx, i) => {
      b.wall('elevator', cx, undefined, { order: 0.2 + i * 0.1 });
    });

    // Placa indicando o andar
    b.wall('sign', 11, undefined, { order: 0.9 });
    b.furn('plant_tall', 1, 2, 'monstera', { order: 0.2 });
    b.furn('plant_tall', 14, 2, 'ficus', { order: 0.21 });

    // Área caminhável do hall + duto vertical contínuo conectando ao andar inferior
    b.walk(1, 2, 14, 10);
    b.walk(4, 0, 6, FLOOR_H);

    const a = b.build();
    a.shade = undefined;
    floors.push(a);
  }

  return floors;
}

/** Mantidos por compatibilidade com importações existentes. */
export function layoutRestroom(): AreaLayout {
  return layoutLounge();
}

export function layoutCafe(): AreaLayout {
  return layoutLounge();
}

export function layoutBreakRoom(): AreaLayout {
  return layoutLounge();
}
