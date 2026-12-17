import React, { useEffect, useRef } from 'react';
import { Animated, Easing, Image, StyleSheet, Text, View } from 'react-native';
import { COLORS, FONTS } from '@/constants/theme';
import { InvitationCard, Reveal } from './Reveal';

export function BlessingsCard() {
  const bell = useRef(new Animated.Value(0)).current;
  const lotus = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.sequence([
      Animated.delay(150),
      Animated.timing(bell, {
        toValue: 1,
        duration: 1200,
        easing: Easing.bounce,
        useNativeDriver: true,
      }),
    ]).start();
    Animated.sequence([
      Animated.delay(700),
      Animated.timing(lotus, {
        toValue: 1,
        duration: 1100,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
    ]).start();
  }, [bell, lotus]);

  const bellY = bell.interpolate({ inputRange: [0, 1], outputRange: [-40, 0] });
  const bellOpacity = bell.interpolate({ inputRange: [0, 0.25, 1], outputRange: [0, 1, 1] });
  const lotusY = lotus.interpolate({ inputRange: [0, 1], outputRange: [26, 0] });
  const lotusOpacity = lotus.interpolate({ inputRange: [0, 0.4, 1], outputRange: [0, 1, 1] });

  return (
    <Reveal>
      <InvitationCard>
        <View style={styles.wrap}>
          <Animated.View style={[styles.toran, { opacity: bellOpacity, transform: [{ translateY: bellY }] }]}>
            <Image source={require('@/assets/invite/toran.png')} style={styles.toranImg} resizeMode="contain" />
          </Animated.View>

          <Text style={styles.lead}>With the blessings of</Text>
          <Text style={styles.names}>Late Shri Shatrunjay Pratap Singh Rathore</Text>
          <Text style={styles.amp}>&amp;</Text>
          <Text style={styles.names}>Smt. Krishna Singh</Text>

          <Animated.View style={[styles.lotus, { opacity: lotusOpacity, transform: [{ translateY: lotusY }] }]}>
            <Image source={require('@/assets/invite/lotus_row.png')} style={styles.lotusImg} resizeMode="contain" />
          </Animated.View>
        </View>
      </InvitationCard>
    </Reveal>
  );
}

const styles = StyleSheet.create({
  wrap: { flex: 1, alignItems: 'center', paddingHorizontal: 26, paddingTop: 12 },
  toran: { height: 150, alignItems: 'center' },
  toranImg: { height: 150, width: 160 },
  lead: {
    fontFamily: FONTS.serifItalic,
    fontSize: 15,
    color: COLORS.muted,
    marginTop: 18,
    letterSpacing: 0.4,
  },
  names: {
    fontFamily: FONTS.display,
    fontSize: 17,
    lineHeight: 28,
    color: COLORS.ink,
    textAlign: 'center',
    marginTop: 10,
  },
  amp: {
    fontFamily: FONTS.serifMed,
    fontSize: 14,
    color: COLORS.gold,
    marginTop: 6,
  },
  lotus: { marginTop: 'auto', marginBottom: 14, alignItems: 'center' },
  lotusImg: { width: 250, height: 70 },
});
