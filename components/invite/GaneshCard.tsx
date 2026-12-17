import React, { useEffect, useRef, useState } from 'react';
import { Animated, Image, StyleSheet, Text, View } from 'react-native';
import { COLORS, FONTS } from '@/constants/theme';
import { InvitationCard, Reveal } from './Reveal';

const SHLOKA = [
  'वक्रतुंड',
  'महाकाय',
  'सूर्यकोटि',
  'समप्रभ।',
  'निर्विघ्नं',
  'कुरु',
  'मे',
  'देव',
  'सर्वकार्येषु',
  'सर्वदा॥',
];

export function GaneshCard() {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const t = setInterval(() => {
      setStep((s) => {
        if (s >= SHLOKA.length) {
          clearInterval(t);
          return s;
        }
        return s + 1;
      });
    }, 520);
    return () => clearInterval(t);
  }, []);

  return (
    <Reveal>
      <InvitationCard>
        <View style={styles.g}>
          <Text style={styles.om}>ॐ</Text>
          <Text style={styles.deva}>ॐ श्री गणेशाय नमः</Text>
          <View style={styles.shlokaBox}>
            {SHLOKA.map((w, i) => (
              <Text
                key={w + i}
                style={[styles.shlokaWord, { opacity: i < step ? 1 : 0 }]}
              >
                {w}
              </Text>
            ))}
          </View>
          <Image source={require('@/assets/invite/ganesh.png')} style={styles.ganeshArt} resizeMode="contain" />
        </View>
      </InvitationCard>
    </Reveal>
  );
}

const styles = StyleSheet.create({
  g: { flex: 1, alignItems: 'center', paddingTop: 26, paddingHorizontal: 20 },
  om: {
    fontFamily: FONTS.devaBold,
    fontSize: 30,
    color: COLORS.gold,
    marginBottom: 4,
  },
  deva: {
    fontFamily: FONTS.devaBold,
    fontSize: 17,
    color: COLORS.ink,
    letterSpacing: 0.5,
    marginBottom: 14,
  },
  shlokaBox: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 6,
  },
  shlokaWord: {
    fontFamily: FONTS.deva,
    fontSize: 14,
    lineHeight: 24,
    color: COLORS.olive,
    marginHorizontal: 4,
  },
  ganeshArt: { flex: 1, width: '100%', marginTop: 4 },
});
