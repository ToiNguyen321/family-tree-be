export function mapNorthRelation(
  vector: { up: number; down: number },
  gender: 'male' | 'female' | 'other',
) {
  if (vector.up === 2 && vector.down === 0) {
    return gender === 'male' ? 'Ông nội' : 'Bà nội';
  }
  return 'Họ hàng';
}
