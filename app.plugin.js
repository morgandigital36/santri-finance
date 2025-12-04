const { withAppBuildGradle } = require('@expo/config-plugins');

module.exports = function withAdMob(config) {
  return withAppBuildGradle(config, (config) => {
    if (config.modResults.language === 'groovy') {
      config.modResults.contents = config.modResults.contents.replace(
        /dependencies\s*{/,
        `dependencies {
    implementation 'com.google.android.gms:play-services-ads:22.6.0'`
      );
    }
    return config;
  });
};
