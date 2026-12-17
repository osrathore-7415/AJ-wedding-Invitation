import React from 'react';
import { Image, Linking, Pressable, StyleSheet, Text, View } from 'react-native';
import { COLORS, FONTS } from '@/constants/theme';
import { InvitationCard, Reveal } from './Reveal';

const CONTACTS = [
  { name: 'Thakur Ajay Singh Rathore', phone: '7898245501' },
  { name: 'Kunwar Arunesh Singh Rathore', phone: '8602772006' },
];

export function RsvpCard() {
  const call = (phone: string) => {
    Linking.openURL(`tel:+91${phone}`).catch(() => undefined);
  };

  return (
    <Reveal>
      <InvitationCard>
        <Image source={require('@/assets/invite/rsvp_flowers.png')} style={styles.topFlowers} resizeMode="contain" />
        <Image source={require('@/assets/invite/rsvp_flowers_bl.png')} style={styles.bottomFlowers} resizeMode="contain" />

        <View style={styles.body}>
          <Text style={styles.lead}>
            Your gracious presence will make{'\n'}our celebration truly special.{'\n'}We look forward to celebrating{'\n'}this joyous occasion with you
          </Text>
          <Text style={styles.title}>RSVP</Text>

          <View style={styles.list}>
            {CONTACTS.map((c) => (
              <Pressable
                key={c.phone}
                onPress={() => call(c.phone)}
                accessibilityRole="button"
                accessibilityLabel={`Call ${c.name}`}
                style={styles.row}
              >
                <Text style={styles.name}>{c.name}</Text>
                <Text style={styles.phone}>+91 {c.phone}</Text>
              </Pressable>
            ))}
          </View>
          <Text style={styles.hint}>Tap a number to call</Text>
        </View>
      </InvitationCard>
    </Reveal>
  );
}

const styles = StyleSheet.create({
  topFlowers: { position: 'absolute', top: 0, right: 0, width: 150, height: 130 },
  bottomFlowers: { position: 'absolute', bottom: 0, left: 0, width: 150, height: 128 },
  body: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 30, paddingTop: 100, paddingBottom: 90 },
  lead: {
    fontFamily: FONTS.serifItalic,
    fontSize: 15,
    color: COLORS.oliveSoft,
    textAlign: 'center',
    lineHeight: 24,
  },
  title: {
    fontFamily: FONTS.display,
    fontSize: 38,
    color: COLORS.ink,
    letterSpacing: 2,
    marginVertical: 12,
  },
  list: { width: '100%', marginTop: 6 },
  row: {
    borderBottomWidth: 1,
    borderBottomColor: COLORS.goldPale,
    paddingVertical: 10,
  },
  name: { fontFamily: FONTS.serifSemi, fontSize: 16, color: COLORS.ink, textAlign: 'center' },
  phone: {
    fontFamily: FONTS.serif,
    fontSize: 15,
    color: COLORS.gold,
    textAlign: 'center',
    marginTop: 2,
    letterSpacing: 0.5,
  },
  hint: { fontFamily: FONTS.serifItalic, fontSize: 12, color: COLORS.muted, marginTop: 14 },
});
