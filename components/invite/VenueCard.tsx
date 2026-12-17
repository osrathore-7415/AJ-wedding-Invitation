import React, { useEffect, useRef } from 'react';
import { Animated, Easing, Image, Linking, Pressable, StyleSheet, Text, View } from 'react-native';
import { COLORS, FONTS } from '@/constants/theme';
import { InvitationCard, Reveal } from './Reveal';

const QUERY = 'City Park Resort, Satna, Madhya Pradesh 485001';

export function VenueCard() {
  const rise = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(rise, {
      toValue: 1,
      duration: 1200,
      delay: 200,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    }).start();
  }, [rise]);

  const y = rise.interpolate({ inputRange: [0, 1], outputRange: [26, 0] });
  const o = rise.interpolate({ inputRange: [0, 0.4, 1], outputRange: [0, 1, 1] });

  const openMaps = () => {
    const url = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(QUERY)}`;
    Linking.openURL(url).catch(() => undefined);
  };

  return (
    <Reveal>
      <InvitationCard>
        <Image source={require('@/assets/invite/venue_flowers.png')} style={styles.flowers} resizeMode="contain" />
        <Animated.View style={[styles.body, { opacity: o, transform: [{ translateY: y }] }]}>
          <Text style={styles.kicker}>THE VENUE</Text>
          <Text style={styles.title}>CITY PARK{'\n'}RESORT</Text>
          <Text style={styles.addr}>Satna, Madhya Pradesh{'\n'}Pin code — 485001</Text>
          <Text style={styles.note}>All celebrations are held at the resort grounds.</Text>

          <Pressable style={styles.btn} onPress={openMaps} accessibilityRole="button">
            <Text style={styles.btnText}>Open in Google Maps</Text>
          </Pressable>
        </Animated.View>
        <Image source={require('@/assets/invite/venue_urns.png')} style={styles.urns} resizeMode="contain" />
      </InvitationCard>
    </Reveal>
  );
}

const styles = StyleSheet.create({
  flowers: { position: 'absolute', top: 0, right: 0, width: 92, height: 210 },
  body: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 30, paddingTop: 60 },
  kicker: { fontFamily: FONTS.serifBold, fontSize: 12, letterSpacing: 4, color: COLORS.gold },
  title: {
    fontFamily: FONTS.display,
    fontSize: 26,
    lineHeight: 38,
    color: COLORS.ink,
    textAlign: 'center',
    marginTop: 10,
  },
  addr: {
    fontFamily: FONTS.serif,
    fontSize: 16,
    color: COLORS.olive,
    textAlign: 'center',
    lineHeight: 26,
    marginTop: 12,
  },
  note: {
    fontFamily: FONTS.serifItalic,
    fontSize: 14,
    color: COLORS.oliveSoft,
    textAlign: 'center',
    marginTop: 12,
    lineHeight: 21,
  },
  btn: {
    marginTop: 20,
    borderWidth: 1,
    borderColor: COLORS.gold,
    borderRadius: 26,
    paddingVertical: 11,
    paddingHorizontal: 24,
    backgroundColor: '#fffdf6',
  },
  btnText: { fontFamily: FONTS.serifSemi, fontSize: 15, color: COLORS.gold, letterSpacing: 0.6 },
  urns: { position: 'absolute', bottom: 0, left: 0, width: '100%', height: 150 },
});
