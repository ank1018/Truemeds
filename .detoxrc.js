/** @type {Detox.DetoxConfig} */
module.exports = {
  testRunner: {
    type: 'jest',
    config: {
      rootDir: 'e2e',
      setupFilesAfterEnv: ['<rootDir>/setup.ts'],
      testMatch: ['**/*.e2e.ts'],
      testTimeout: 120000,
    },
  },
  apps: {
    'ios.debug': {
      type: 'ios.app',
      binaryPath: 'packages/app/ios/build/Build/Products/Debug-iphonesimulator/Truemeds.app',
      build: 'cd packages/app && xcodebuild -workspace ios/Truemeds.xcworkspace -scheme Truemeds -configuration Debug -sdk iphonesimulator -derivedDataPath ios/build',
    },
    'android.debug': {
      type: 'android.apk',
      binaryPath: 'packages/app/android/app/build/outputs/apk/debug/app-debug.apk',
      build: 'cd packages/app/android && ./gradlew assembleDebug assembleAndroidTest -DtestBuildType=debug',
    },
  },
  devices: {
    simulator: {
      type: 'ios.simulator',
      device: { type: 'iPhone 15', os: 'iOS 17.0' },
    },
    emulator: {
      type: 'android.emulator',
      device: { avdName: 'Pixel_6_API_34' },
    },
  },
  configurations: {
    'ios.sim.debug': {
      device: 'simulator',
      app: 'ios.debug',
    },
    'android.emu.debug': {
      device: 'emulator',
      app: 'android.debug',
    },
  },
};
