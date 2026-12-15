cat << 'EOF' > client/src/world/layout/corridor.ts
import { COL_W, CORRIDOR_H, ROOM_H, TOWER_COLS, TOWER_FLOORS } from '../constants';
import { AreaBuilder } from './builder';
import { floorTopY } from './geometry';
import type { AreaLayout } from './types';

export const CORRIDOR_ID = 'core:corredor';
export const ENTRANCE_ROW = floorTopY(0) + ROOM_H + 1;

export function layoutCorridor(_cols: number): AreaLayout {
  const w = TOWER_COLS * COL_W;
  const totalH = TOWER_FLOORS * (ROOM_H + CORRIDOR_H);
  const b = new AreaBuilder(CORRIDOR_ID, 'corridor', { x: 0, y: 0, w, h: totalH });

  for (let f = 0; f < TOWER_FLOORS; f++) {
    const ly = floorTopY(f) + ROOM_H;
    b.floor('concrete', 0, ly, w, CORRIDOR_H, 501 + f);
    b.rug(2, ly + 0.9, w - 4, 1.2, '#0284c7', 520 + f);
    b.walk(1, ly, w - 2, CORRIDOR_H);

    // Pontos de conversa no hall de cada andar
    b.spot('talk', 14, ly + 1, 'right', { group: `talk:andar:${f}`, dx: -1 });
    b.spot('talk', 15, ly + 1, 'left', { group: `talk:andar:${f}`, dx: 1 });
  }

  return b.build();
}
EOF
