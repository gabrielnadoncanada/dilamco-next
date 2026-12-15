// Deux soumissions de la Rive-Nord. Montants avant taxes, electromenagers exclus.
// Une ligne a zero dans B est comprise dans les autres postes.
export const lines = [
  ["Armoires", "Cabinetry", 14800, 19500],
  ["Quartz", "Quartz", 3200, 7475],
  ["Dosseret", "Backsplash", 1800, 3500],
  ["Plancher", "Flooring", 800, 8600],
  ["Électricité", "Electrical", 2200, 2900],
  ["Plomberie", "Plumbing", 2400, 2600],
  ["Finition", "Finishing", 900, 4650],
  ["Démolition", "Demolition", 1500, 0],
  ["Gestion et conception", "Management and design", 1250, 0],
  ["Raccordement", "Connections", 400, 0],
] as const;
export const totals = [2, 3].map((index) =>
  lines.reduce((sum, line) => sum + Number(line[index]), 0),
);
export const difference = totals[1] - totals[0];
export const floorDifference = lines[3][3] - lines[3][2];
