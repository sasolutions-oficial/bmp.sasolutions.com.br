export const getMissingPositions = (turns) => {
  const fullPositions = [...Array(9).keys()];
  const occupiedPositions = new Set(turns.map((turn) => turn.position));
  const missingPositions = fullPositions.filter(
    (position) => !occupiedPositions.has(position)
  );

  return missingPositions;
};
