export type Point = { pair_idx: number; lang: 'eng' | 'nob'; x: number; y: number }

export type PointsJson = {
  model: string
  n_layers: number
  pairs: { id: string; eng: string; nob: string }[]
  alignment: { layer: number; pair: number; random: number }[]
  projection: Record<string, Point[]>
}
