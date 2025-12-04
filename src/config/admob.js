import { Platform } from 'react-native';
import { TestIds } from 'react-native-google-mobile-ads';

// AdMob Configuration
export const ADMOB_CONFIG = {
  // App IDs
  APP_ID: 'ca-app-pub-8641595089112741~3355851684',
  
  // Ad Unit IDs
  BANNER_AD_UNIT_ID: __DEV__ 
    ? TestIds.BANNER 
    : 'ca-app-pub-8641595089112741/3713453646',
  
  // Future ad units (uncomment when needed)
  // INTERSTITIAL_AD_UNIT_ID: __DEV__
  //   ? TestIds.INTERSTITIAL
  //   : 'ca-app-pub-8641595089112741/XXXXXXXXXX',
  
  // REWARDED_AD_UNIT_ID: __DEV__
  //   ? TestIds.REWARDED
  //   : 'ca-app-pub-8641595089112741/XXXXXXXXXX',
};

// Request options for ads
export const AD_REQUEST_OPTIONS = {
  requestNonPersonalizedAdsOnly: false,
  keywords: ['finance', 'money', 'budget', 'santri', 'education'],
};

export default ADMOB_CONFIG;
