// Geometria da Torre dos Vingadores: mapeamento vertical de andares (0 = Térreo .. 5 = Cobertura).
import { BUILDING_H, COL_W, CORRIDOR_H, FLOOR_H, ROOM_H, TILE, TOWER_COLS, TOWER_FLOORS } from '../constants';
import type { TileRect } from './types';

export type Side = 'north' | 'south';

/** Converte o índice do andar (0 = Térreo, 5 = Cobertura) para o topo em tiles (Y cresce para baixo). */
export function floorTopY(floorIndex: number): number {
  const clamped = Math.max(0, Math.min(TOWER_FLOORS - 1, floorIndex));
  return (TOWER_FLOORS - 1 - clamped) * FLOOR_H;
}

/** Todas as salas de especialidade dos Vingadores ficam na Coluna 1 (à direita do elevador). */
export function slotColumn(_slot: number): number {
  return 1;
}

/** Todas as salas abrem para o hall frontal do seu respectivo andar. */
export function slotSide(_slot: number): Side {
  return 'north';
}

/** Retângulo (tiles) da sala no andar correspondente ao slot. */
export function cellRect(_col: number, _side: Side, floorIndex = 0): TileRect {
  return { x: COL_W, y: floorTopY(floorIndex), w: COL_W, h: ROOM_H };
}

export function slotRect(slot: number): TileRect {
  return cellRect(1, 'north', slot);
}

/** Retorna o andar (slot) correspondente a uma coordenada Y em tiles. */
export function slotAt(_col: number, _side: Side, ty = 0): number {
  const fromTop = Math.floor(Math.max(0, ty) / FLOOR_H);
  return Math.max(0, Math.min(TOWER_FLOORS - 1, TOWER_FLOORS - 1 - fromTop));
}

/** A Torre tem largura fixa de 2 colunas (Elevador + Sala do Andar). */
export function columnsFor(_slots: Iterable<number>): number {
  return TOWER_COLS;
}

export function corridorRect(_cols: number, floorIndex = 0): TileRect {
  return { x: 0, y: floorTopY(floorIndex) + ROOM_H, w: TOWER_COLS * COL_W, h: CORRIDOR_H };
}

export function buildingRect(_cols: number): TileRect {
  return { x: 0, y: 0, w: TOWER_COLS * COL_W, h: BUILDING_H };
}

export function rectPx(r: TileRect): { x: number; y: number; w: number; h: number } {
  return { x: r.x * TILE, y: r.y * TILE, w: r.w * TILE, h: r.h * TILE };
}

export function inRect(r: TileRect, tx: number, ty: number): boolean {
  return tx >= r.x && ty >= r.y && tx < r.x + r.w && ty < r.y + r.h;
}
