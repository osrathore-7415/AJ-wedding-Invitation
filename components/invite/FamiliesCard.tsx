import React, { useEffect, useRef } from 'react';
import { Animated, Easing, Image, StyleSheet, Text, View } from 'react-native';
import { COLORS, FONTS } from '@/constants/theme';
import { InvitationCard, Reveal } from './Reveal';

export function FamiliesCard() {
  const rise = useRef(new Animated.Value(0)).current;
  const garland = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.sequence([
      Animated.delay(120),
      Animated.timing(garland, {
        toValue: 1,
        duration: 1200,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
    ]).start();
    Animated.sequence([
      Animated.delay(450),
      Animated.timing(rise, {
        toValue: 1,
        duration: 1100,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
    ]).start();
  }, [rise, garland]);

  const garlandY = garland.interpolate({ inputRange: [0, 1], outputRange: [-30, 0] });
  const garlandOpacity = garland.interpolate({ inputRange: [0, 0.3, 1], outputRange: [0, 1, 1] });
  const riseY = rise.interpolate({ inputRange: [0, 1], outputRange: [24, 0] });
  const riseOpacity = rise.interpolate({ inputRange: [0, 0.4, 1], outputRange: [0, 1, 1] });

  return (
    <Reveal>
      <InvitationCard>
        <Animated.View style={[styles.garland, { opacity: garlandOpacity, transform: [{ translateY: garlandY }] }]}>
          <Image source={require('@/assets/invite/card4_garland.png')} style={styles.garlandImg} resizeMode="contain" />
        </Animated.View>

        <Animated.View style={[styles.content, { opacity: riseOpacity, transform: [{ translateY: riseY }] }]}>
          <Text style={styles.request}>request your gracious presence{'\n'}at the wedding of their daughter</Text>
          <Text style={styles.name}>Anjnesh</Text>
          <Text style={styles.with}>with</Text>
          <Text style={styles.name}>Avantika</Text>
          <Text style={styles.parents}>Shri Ajay Singh Rathore{'\n'}&amp; Smt. Geeta Singh</Text>
        </Animated.View>

        <Image source={require('@/assets/invite/card4_flowers.png')} style={styles.flowers} resizeMode="contain" />
      </InvitationCard>
    </Reveal>
  );
}

const styles = StyleSheet.create({
  garland: { position: 'absolute', top: 0, left: 0 },
  garlandImg: { width: 130, height: 150 },
  content: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 26, paddingTop: 40 },
  request: {
    fontFamily: FONTS.serifItalic,
    fontSize: 15,
    color: COLORS.muted,
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 14,
  },
  name: { fontFamily: FONTS.display, fontSize: 26, color: COLORS.ink, lineHeight: 38 },
  with: {
    fontFamily: FONTS.serifItalic,
    fontSize: 13,
    color: COLORS.gold,
    marginVertical: 4,
    letterSpacing: 1,
  },
  parents: {
    fontFamily: FONTS.serifSemi,
    fontSize: 16,
    color: COLORS.olive,
    textAlign: 'center',
    lineHeight: 26,
    marginTop: 18,
  },
  flowers: { position: 'absolute', bottom: 0, right: 0, width: 130, height: 160 },
});
