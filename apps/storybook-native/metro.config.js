const { withStorybook } = require('@storybook/react-native/withStorybook')
const { getDefaultConfig } = require('expo/metro-config')
const { withUniwindConfig } = require('uniwind/metro')

module.exports = withUniwindConfig(
  withStorybook(getDefaultConfig(__dirname), { liteMode: true }),
  { cssEntryFile: './global.css' },
)
