export const getRandomPositionOfGetMissingPositions = (missingPositions) => {
  const randomPosition = Math.floor(Math.random() * missingPositions.length);
  return missingPositions[randomPosition];
};
