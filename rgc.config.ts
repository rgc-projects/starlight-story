import { defineRgcConfig } from '@rgc/game-kit/config';

export default defineRgcConfig({
  gameId: 'starlight-story',
  displayName: '星辉物语',
  defaultTarget: 'web',
  orientation: 'landscape',
  targets: {
    web: {
      shell: 'web',
      platform: 'web',
      cloud: 'local',
      orientation: 'landscape',
      defaultRemoteConfig: { adsEnabled: false },
      gate: { maxBundleMB: 8, requireRelativeBase: true },
    },
    taptap: {
      shell: 'web',
      platform: 'taptap',
      cloud: 'taptap-cloud',
      appId: 'REPLACE_WITH_TAPTAP_APP_ID',
      orientation: 'landscape',
      defaultRemoteConfig: { adsEnabled: false },
      gate: { maxBundleMB: 5, requireRelativeBase: true, excludeDirs: ['official'] },
    },
    android: {
      shell: 'web',
      platform: 'capacitor',
      cloud: 'local',
      appId: 'com.rgc.starlightstory',
      orientation: 'landscape',
      defaultRemoteConfig: { adsEnabled: false },
      gate: { maxBundleMB: 8, requireRelativeBase: true },
    },
  },
});
