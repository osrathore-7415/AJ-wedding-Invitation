import React, { useEffect, useRef } from 'react';
import { Animated, Easing, Image, Linking, Pressable, StyleSheet, Text, View } from 'react-native';
import { COLORS, FONTS } from '@/constants/theme';
import { InvitationCard, Reveal } from './Reveal';

const VENUES = [
  {
    id: 'resort',
    label: 'THE RESORT',
    name: 'CITY PARK RESORT',
    address: 'Satna, Madhya Pradesh\nPin code — 485001',
    maps: 'https://www.google.com/maps/search/?api=1&query=City%20Park%2C%20Satna%2C%20Madhya%20Pradesh%20485001',
    button: 'Open in Google Maps',
  },
  {
    id: 'home',
    label: 'THE HOME',
    name: "Rathore's House",
    address: 'Dhawari Lane No. 5\nSatna, Madhya Pradesh',
    maps: 'https://maps.app.goo.gl/Uypn2RTzqjUXfoGg8?g_st=ac',
    button: 'Open in Google Maps',
  },
];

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

  const openMaps = (url: string) => {
    Linking.openURL(url).catch(() => undefined);
  };

  return (
    <Reveal>
      <InvitationCard ratio={2.05}>
        <View style={styles.urnsWrap} pointerEvents="none">
          <Image source={require('@/assets/invite/venue_urns.png')} style={styles.urns} resizeMode="contain" />
        </View>
        <View style={styles.flowersWrap} pointerEvents="none">
          <Image source={require('@/assets/invite/venue_flowers.png')} style={styles.flowers} resizeMode="contain" />
        </View>
        <Animated.View style={[styles.body, { opacity: o, transform: [{ translateY: y }] }]}>
          <Text style={styles.kicker}>THE VENUE</Text>
          <Text style={styles.title}>WHERE WE{'\n'}CELEBRATE</Text>

          {VENUES.map((v) => (
            <View key={v.id} style={styles.block}>
              <Text style={styles.blockLabel}>{v.label}</Text>
              <Text style={styles.blockName}>{v.name}</Text>
              <Text style={styles.addr}>{v.address}</Text>
              <Pressable
                style={styles.btn}
                onPress={() => openMaps(v.maps)}
                accessibilityRole="button"
                accessibilityLabel={`${v.name} — open in Google Maps`}
              >
                <Text style={styles.btnText}>{v.button}</Text>
              </Pressable>
            </View>
          ))}

          <Text style={styles.note}>Tap a venue to get directions.</Text>
        </Animated.View>
      </InvitationCard>
    </Reveal>
  );
}

const styles = StyleSheet.create({
  flowersWrap: { position: 'absolute', top: 0, right: 0, width: 78, height: 185, opacity: 0.95 },
  flowers: { width: '100%', height: '100%' },
  body: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 26,
    paddingTop: 56,
    paddingBottom: 100,
    zIndex: 2,
  },
  kicker: { fontFamily: FONTS.serifBold, fontSize: 12, letterSpacing: 4, color: COLORS.gold },
  title: {
    fontFamily: FONTS.display,
    fontSize: 24,
    lineHeight: 34,
    color: COLORS.ink,
    textAlign: 'center',
    marginTop: 8,
    marginBottom: 4,
  },
  block: {
    width: '100%',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: COLORS.goldPale,
    paddingTop: 12,
    marginTop: 12,
  },
  blockLabel: { fontFamily: FONTS.serifBold, fontSize: 10, letterSpacing: 3, color: COLORS.gold },
  blockName: {
    fontFamily: FONTS.display,
    fontSize: 17,
    lineHeight: 26,
    color: COLORS.ink,
    textAlign: 'center',
    marginTop: 4,
  },
  addr: {
    fontFamily: FONTS.serif,
    fontSize: 14.5,
    color: COLORS.olive,
    textAlign: 'center',
    lineHeight: 22,
    marginTop: 6,
  },
  note: {
    fontFamily: FONTS.serifItalic,
    fontSize: 13,
    color: COLORS.oliveSoft,
    textAlign: 'center',
    marginTop: 14,
  },
  btn: {
    marginTop: 12,
    borderWidth: 1,
    borderColor: COLORS.gold,
    borderRadius: 26,
    paddingVertical: 9,
    paddingHorizontal: 22,
    backgroundColor: '#fffdf6',
  },
  btnText: { fontFamily: FONTS.serifSemi, fontSize: 14, color: COLORS.gold, letterSpacing: 0.6 },
  urnsWrap: { position: 'absolute', bottom: 0, left: 0, width: 270, height: 105, opacity: 0.5, zIndex: 0 },
  urns: { width: '100%', height: '100%' },
});
