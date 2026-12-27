// Bun keeps every package in node_modules/.bun/<name>/node_modules/<name>, so
// the preset's pattern would skip the React Native sources Babel must compile.
const compiled = [
  '@react-native',
  '@rn-primitives',
  'react-native',
  'uniwind',
].join('|')

module.exports = {
  preset: '@react-native/jest-preset',
  testMatch: ['<rootDir>/src/**/*.test.tsx'],
  transformIgnorePatterns: [`/node_modules/(?!\\.bun/|(?:${compiled})(?:/|$))`],
}
