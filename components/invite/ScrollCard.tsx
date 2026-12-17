import React, { useEffect, useRef, useState } from 'react';
import { Animated, Easing, Image, Linking, Pressable, StyleSheet, Text, View } from 'react-native';
import { COLORS, FONTS } from '@/constants/theme';
import { InvitationCard, Reveal } from './Reveal';

const EVENT_DATE = '20270131';

function Petal({ delay, left }: { delay: number; left: number }) {
  const anim = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.delay(delay),
        Animated.timing(anim, {
          toValue: 1,
          duration: 5200,
          easing: Easing.linear,
          useNativeDriver: true,
        }),
      ])
    );
    loop.start();
    return () => loop.stop();
  }, [anim, delay]);

  const translateY = anim.interpolate({ inputRange: [0, 1], outputRange: [-60, 620] });
  const translateX = anim.interpolate({ inputRange: [0, 0.5, 1], outputRange: [0, 18, -8] });
  const rotate = anim.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '320deg'] });

  return (
    <Animated.View
      pointerEvents="none"
      style={[
        styles.petal,
        { left, transform: [{ translateY }, { translateX }, { rotate }] },
      ]}
    >
      <View style={styles.petalShape} />
    </Animated.View>
  );
}

export function ScrollCard() {
  const [open, setOpen] = useState(false);
  const openAnim = useRef(new Animated.Value(0)).current;
  const monogram = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.timing(openAnim, {
      toValue: open ? 1 : 0,
      duration: 1100,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: false,
    }).start();
    Animated.timing(monogram, {
      toValue: open ? 0 : 1,
      duration: 500,
      useNativeDriver: true,
    }).start();
  }, [open, openAnim, monogram]);

  const paperHeight = openAnim.interpolate({ inputRange: [0, 1], outputRange: [54, 430] });
  const rodOpacity = openAnim.interpolate({ inputRange: [0, 0.15, 1], outputRange: [1, 1, 1] });
  const innerOpacity = openAnim.interpolate({ inputRange: [0.35, 0.8], outputRange: [0, 1] });
  const innerTranslate = openAnim.interpolate({ inputRange: [0, 1], outputRange: [16, 0] });

  const addToCalendar = () => {
    const url =
      'https://calendar.google.com/calendar/render?action=TEMPLATE' +
      '&text=' + encodeURIComponent('Wedding of Anjnesh & Avantika') +
      '&dates=' + EVENT_DATE + 'T180000Z/' + '20270201T130000Z' +
      '&details=' + encodeURIComponent('With the blessings of our elders. City Park Resort, Satna, Madhya Pradesh 485001') +
      '&location=' + encodeURIComponent('City Park Resort, Satna, Madhya Pradesh 485001');
    Linking.openURL(url).catch(() => undefined);
  };

  return (
    <Reveal>
      <InvitationCard>
        <Image source={require('@/assets/invite/flowers_scroll_tl.png')} style={styles.tl} resizeMode="contain" />
        <Image source={require('@/assets/invite/flowers_scroll_br.png')} style={styles.br} resizeMode="contain" />

        <View style={styles.scrollWrap}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={open ? 'Scroll opened' : 'Tap the scroll to open'}
            onPress={() => setOpen((v) => !v)}
            style={styles.press}
          >
            <Animated.View style={[styles.rodTop, { opacity: rodOpacity }]}>
              <Image source={require('@/assets/invite/rod_top.png')} style={styles.rod} resizeMode="contain" />
            </Animated.View>

            <Animated.View style={[styles.paper, { height: paperHeight }]}>
              <Animated.View
                style={[styles.inner, { opacity: innerOpacity, transform: [{ translateY: innerTranslate }] }]}
              >
                <Text style={styles.kicker}>WEDDING INVITATION</Text>
                <Text style={styles.name}>Anjnesh</Text>
                <Text style={styles.and}>and</Text>
                <Text style={styles.name}>Avantika</Text>
                <Pressable
                  onPress={(e: any) => {
                    e?.stopPropagation?.();
                    addToCalendar();
                  }}
                  style={styles.datePill}
                >
                  <Text style={styles.dateText}>31st January 2027 · Sunday</Text>
                </Pressable>
                <Text style={styles.venue}>City Park Resort{'\n'}Satna, Madhya Pradesh</Text>
              </Animated.View>

              <Animated.View style={[styles.mono, { opacity: monogram }]}>
                <Text style={styles.monoText}>
                  V<Text style={styles.monoSmall}>T</Text>
                </Text>
              </Animated.View>
            </Animated.View>

            <Animated.View style={[styles.rodBottom, { opacity: rodOpacity }]}>
              <Image source={require('@/assets/invite/rod_bottom.png')} style={styles.rod} resizeMode="contain" />
            </Animated.View>

            <Text style={styles.hint}>
              {open ? 'Tap the date to add it to your calendar' : 'Tap the scroll to open'}
            </Text>
          </Pressable>
        </View>

        {open &&
          [0, 1, 2, 3, 4, 5].map((i) => (
            <Petal key={i} delay={i * 700} left={28 + i * 52} />
          ))}

      </InvitationCard>
    </Reveal>
  );
}

const styles = StyleSheet.create({
  tl: { position: 'absolute', top: 0, left: 0, width: 190, height: 100 },
  br: { position: 'absolute', bottom: -6, right: -6, width: 145, height: 185 },
  scrollWrap: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  press: { width: '84%', alignItems: 'center' },
  rodTop: { width: '100%', height: 26, justifyContent: 'center' },
  rodBottom: { width: '100%', height: 26, justifyContent: 'center' },
  rod: { width: '100%', height: 26 },
  paper: {
    width: '100%',
    backgroundColor: '#fffaf0',
    borderLeftWidth: 1,
    borderRightWidth: 1,
    borderColor: COLORS.goldPale,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  inner: { alignItems: 'center', paddingHorizontal: 12 },
  mono: { position: 'absolute', alignItems: 'center', justifyContent: 'center' },
  monoText: { fontFamily: FONTS.displayBold, fontSize: 46, color: COLORS.ink },
  monoSmall: { fontSize: 26, color: COLORS.gold },
  kicker: {
    fontFamily: FONTS.serifBold,
    fontSize: 12,
    letterSpacing: 4,
    color: COLORS.gold,
    marginBottom: 10,
  },
  name: { fontFamily: FONTS.display, fontSize: 30, color: COLORS.ink, lineHeight: 40 },
  and: {
    fontFamily: FONTS.serifItalic,
    fontSize: 14,
    color: COLORS.muted,
    marginVertical: 2,
  },
  datePill: {
    marginTop: 12,
    borderWidth: 1,
    borderColor: COLORS.goldSoft,
    borderRadius: 20,
    paddingVertical: 6,
    paddingHorizontal: 14,
    backgroundColor: '#fffdf6',
  },
  dateText: { fontFamily: FONTS.serifSemi, fontSize: 13, color: COLORS.gold, letterSpacing: 0.5 },
  venue: {
    fontFamily: FONTS.serif,
    fontSize: 14,
    color: COLORS.olive,
    textAlign: 'center',
    marginTop: 10,
    lineHeight: 20,
  },
  hint: {
    fontFamily: FONTS.serifItalic,
    fontSize: 13,
    color: COLORS.muted,
    marginTop: 14,
    letterSpacing: 0.4,
  },
  petal: { position: 'absolute', top: 0 },
  petalShape: {
    width: 12,
    height: 16,
    borderRadius: 12,
    backgroundColor: '#e9a7bd',
    opacity: 0.85,
  },
});
