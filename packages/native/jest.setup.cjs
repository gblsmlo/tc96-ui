// The Expo packages read both as they load: the Expo build writes the first, and the app creates the global on a phone.
process.env.EXPO_OS = 'ios'
require('expo-modules-core/src/polyfill/dangerous-internal').installExpoGlobalPolyfill()
// No native module exists here: each one answers with an object that does nothing.
globalThis.expo.modules = new Proxy(
  {},
  {
    get: () => ({
      addListener: () => ({ remove() {} }),
      getVerticalBarEdge: () => null,
    }),
  },
)
