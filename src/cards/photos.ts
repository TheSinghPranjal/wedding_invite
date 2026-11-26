/** Curated Unsplash photographs (free to use under the Unsplash licence). */
export const photos = {
  ringsHands: '1465495976277-4387d4b0b4c6',
  aisle: '1469371670807-013ccf25f16a',
  balloons: '1511285560929-80b456fea0bc',
  ringsRoses: '1515934751635-c81c6bc9a2d8',
  bouquetGlow: '1519741497674-611481863552',
  gazebo: '1523438885200-e635ba2c371e',
  hillsWalk: '1532712938310-34cb3982ef74',
  blackBeach: '1544078751-58fee2d8a03b',
  veil: '1546032996-6dfacbacbf3f',
  confettiKiss: '1583939003579-730e3918a45a',
  lakeside: '1591604466107-ec97de577aff',
  petalExit: '1595407753234-0882f1e77954',
  mehendiHands: '1597157639073-69284dc0fdaf',
  valleyCouple: '1604017011826-d3b4c23f8914',
  varmala: '1610173826608-bd1f53a52db1',
  silkSaree: '1617627143750-d86bc21e42bb',
} as const;

export function photoUrl(id: string, width = 700): string {
  return `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${width}&q=70`;
}
