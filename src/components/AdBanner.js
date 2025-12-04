import React from 'react';
import { View, StyleSheet } from 'react-native';
import { BannerAd, BannerAdSize } from 'react-native-google-mobile-ads';
import { ADMOB_CONFIG, AD_REQUEST_OPTIONS } from '../config/admob';

export default function AdBanner() {
  return (
    <View style={styles.container}>
      <BannerAd
        unitId={ADMOB_CONFIG.BANNER_AD_UNIT_ID}
        size={BannerAdSize.ANCHORED_ADAPTIVE_BANNER}
        requestOptions={AD_REQUEST_OPTIONS}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    paddingVertical: 4,
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
  },
});
