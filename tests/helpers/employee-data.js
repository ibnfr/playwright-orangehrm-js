function randomSuffix(len = 6) {
  const chars = 'abcdefghijklmnopqrstuvwxyz';
  return Array.from({ length: len }, () =>
    chars[Math.floor(Math.random() * chars.length)]
  ).join('');
}

export function buildEmployee() {
  const suffix = randomSuffix();
  return {
    firstName: `Qatest${suffix}`,
    lastName: `Auto${suffix}`,
  };
}

module.exports = { buildEmployee };