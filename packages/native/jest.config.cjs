// Bun keeps every package in node_modules/.bun/<name>/node_modules/<name>, so
// the preset's pattern would skip the React Native sources Babel must compile.
const compiled = [
  '@expo',
  '@react-native',
  '@rn-primitives',
  'expo(?:-[^/]+)?',
  'react-native',
  'react-native-[^/]+',
  'standard-navigation',
  'uniwind',
].join('|')

module.exports = {
  preset: '@react-native/jest-preset',
  // The preset maps `react-native/*` to files and skips the names its package.json exports.
  moduleNameMapper: {
    '^react-native/unstable-internals-do-not-use$':
      require.resolve('react-native/unstable-internals-do-not-use'),
  },
  setupFiles: ['<rootDir>/jest.setup.cjs'],
  testMatch: ['<rootDir>/src/**/*.test.tsx'],
  // React Native loads its modules on first use, so with an empty cache the first test of a file compiles them.
  testTimeout: 20_000,
  transformIgnorePatterns: [`/node_modules/(?!\\.bun/|(?:${compiled})(?:/|$))`],
}
