import React, { useState } from 'react';
import { Image, Linking, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { COLORS, FONTS } from '@/constants/theme';
import { InvitationCard, Reveal } from './Reveal';

const WHATSAPP = '918770968669';
const WHATSAPP_LABEL = '+91 87709 68669';

const SAMPLE_WISHES = [
  { name: 'Kavya', text: 'Wishing you both a lifetime of laughter, adventure and love. So happy to be at the mandap!' },
  { name: 'Rahul', text: 'So happy for you two. May you always be a spot on the dance floor at the Sangeet.' },
];

export function WishesCard() {
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');

  const send = () => {
    const who = name.trim() ? name.trim() : 'A friend of the family';
    const wish = message.trim()
      ? message.trim()
      : 'Wishing you a lifetime of love, laughter and togetherness.';
    const body =
      `Namaste Anjnesh & Avantika,\n\n` +
      `${wish}\n\n` +
      `From: ${who}\n` +
      `— sent via the wedding invitation`;
    Linking.openURL(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(body)}`).catch(() => undefined);
  };

  return (
    <Reveal>
      <InvitationCard>
        <Image source={require('@/assets/invite/wishes_flowers.png')} style={styles.flowers} resizeMode="contain" />
        <View style={styles.body}>
          <Text style={styles.kicker}>FOR ANJNESH &amp; AVANTIKA</Text>
          <Text style={styles.title}>SEND YOUR WISHES</Text>

          <TextInput
            value={name}
            onChangeText={setName}
            placeholder="Your name"
            placeholderTextColor={COLORS.muted}
            style={styles.input}
            returnKeyType="next"
          />
          <TextInput
            value={message}
            onChangeText={setMessage}
            placeholder="Write a message for the couple"
            placeholderTextColor={COLORS.muted}
            style={[styles.input, styles.multiline]}
            multiline
          />

          <Pressable style={styles.btn} onPress={send} accessibilityRole="button">
            <Text style={styles.btnText}>Send wishes on WhatsApp</Text>
            <Text style={styles.btnSub}>to {WHATSAPP_LABEL}</Text>
          </Pressable>

          <View style={styles.wishes}>
            {SAMPLE_WISHES.map((w) => (
              <View key={w.name} style={styles.wish}>
                <Text style={styles.wishText}>“{w.text}”</Text>
                <Text style={styles.wishName}>{w.name.toUpperCase()}</Text>
              </View>
            ))}
          </View>
        </View>
      </InvitationCard>
    </Reveal>
  );
}

const styles = StyleSheet.create({
  flowers: { position: 'absolute', top: 0, left: 0, width: 200, height: 90 },
  body: { flex: 1, paddingHorizontal: 24, paddingTop: 78, alignItems: 'center' },
  kicker: {
    fontFamily: FONTS.serifBold,
    fontSize: 11,
    letterSpacing: 3,
    color: COLORS.gold,
  },
  title: {
    fontFamily: FONTS.display,
    fontSize: 21,
    color: COLORS.ink,
    marginTop: 6,
    marginBottom: 16,
  },
  input: {
    width: '100%',
    borderWidth: 1,
    borderColor: COLORS.goldPale,
    borderRadius: 6,
    backgroundColor: '#fffdf6',
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontFamily: FONTS.serif,
    fontSize: 15,
    color: COLORS.ink,
    marginBottom: 10,
  },
  multiline: { height: 84, textAlignVertical: 'top' },
  btn: {
    borderWidth: 1,
    borderColor: COLORS.gold,
    borderRadius: 24,
    paddingVertical: 10,
    paddingHorizontal: 22,
    backgroundColor: '#fffdf6',
    marginTop: 4,
  },
  btnText: { fontFamily: FONTS.serifSemi, fontSize: 14, color: COLORS.gold, letterSpacing: 0.5 },
  btnSub: { fontFamily: FONTS.serif, fontSize: 11, color: COLORS.muted, marginTop: 3 },
  wishes: { width: '100%', marginTop: 16 },
  wish: {
    borderLeftWidth: 2,
    borderLeftColor: COLORS.goldSoft,
    paddingLeft: 10,
    marginBottom: 12,
  },
  wishText: { fontFamily: FONTS.serifItalic, fontSize: 13, color: COLORS.olive, lineHeight: 20 },
  wishName: {
    fontFamily: FONTS.serifBold,
    fontSize: 11,
    color: COLORS.muted,
    letterSpacing: 1.5,
    marginTop: 4,
  },
});
