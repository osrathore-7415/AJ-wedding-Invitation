import React, { useState } from 'react';
import { Image, Linking, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { COLORS, FONTS } from '@/constants/theme';
import { InvitationCard, Reveal } from './Reveal';

const CONTACTS = [
  { name: 'Thakur Ajay Singh Rathore', phone: '7898245501' },
  { name: 'Kunwar Arunesh Singh Rathore', phone: '8602772006' },
];

const WHATSAPP = '918770968669';
const WHATSAPP_LABEL = '+91 87709 68669';

export function RsvpCard() {
  const [guestName, setGuestName] = useState('');
  const [attending, setAttending] = useState<boolean | null>(null);

  const choose = (value: boolean) => setAttending(value);

  const call = (phone: string) => {
    Linking.openURL(`tel:+91${phone}`).catch(() => undefined);
  };

  const sendRsvp = () => {
    if (attending === null) return;
    const who = guestName.trim() ? guestName.trim() : 'A guest of the family';
    const status = attending
      ? 'Yes — I will be there 🎉'
      : 'No — unfortunately I cannot make it';
    const body =
      `Namaste Anjnesh & Avantika,\n\n` +
      `RSVP: ${status}\n` +
      `Name: ${who}\n` +
      `— sent via the wedding invitation`;
    Linking.openURL(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(body)}`).catch(() => undefined);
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

          <View style={styles.attendBlock}>
            <Text style={styles.attendQuestion}>Will you be joining us?</Text>
            <Text style={styles.attendNote}>
              Tap Yes or No — your response is sent to the couple on WhatsApp.
            </Text>
            <TextInput
              value={guestName}
              onChangeText={setGuestName}
              placeholder="Your name"
              placeholderTextColor={COLORS.muted}
              style={styles.nameInput}
              accessibilityLabel="Your name"
            />
            <View style={styles.choiceRow}>
              <Pressable
                onPress={() => choose(true)}
                accessibilityRole="button"
                accessibilityLabel="Yes, I will attend"
                accessibilityState={{ selected: attending === true }}
                style={[styles.choice, attending === true && styles.choiceYesSelected]}
              >
                <Text style={[styles.choiceText, attending === true && styles.choiceTextSelected]}>Yes</Text>
              </Pressable>
              <Pressable
                onPress={() => choose(false)}
                accessibilityRole="button"
                accessibilityLabel="No, I cannot attend"
                accessibilityState={{ selected: attending === false }}
                style={[styles.choice, attending === false && styles.choiceNoSelected]}
              >
                <Text style={[styles.choiceText, attending === false && styles.choiceTextSelected]}>No</Text>
              </Pressable>
            </View>
            {attending !== null && (
              <>
                <Text style={styles.confirm}>
                  {attending
                    ? `Thank you${guestName.trim() ? `, ${guestName.trim()}` : ''} — we have noted that you will be there.`
                    : `Thank you${guestName.trim() ? `, ${guestName.trim()}` : ''} — we will miss you, but we are grateful to know.`}
                </Text>
                <Pressable
                  style={styles.btn}
                  onPress={sendRsvp}
                  accessibilityRole="button"
                  accessibilityLabel="Send my RSVP on WhatsApp"
                >
                  <Text style={styles.btnText}>Send my RSVP on WhatsApp</Text>
                  <Text style={styles.btnSub}>to {WHATSAPP_LABEL}</Text>
                </Pressable>
              </>
            )}
          </View>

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
  attendBlock: { width: '100%', alignItems: 'center', marginBottom: 10 },
  attendQuestion: {
    fontFamily: FONTS.serifSemi,
    fontSize: 16,
    color: COLORS.ink,
    letterSpacing: 0.4,
    marginBottom: 4,
  },
  attendNote: {
    fontFamily: FONTS.serifItalic,
    fontSize: 12,
    color: COLORS.muted,
    textAlign: 'center',
    marginBottom: 10,
  },
  nameInput: {
    width: '100%',
    borderBottomWidth: 1,
    borderBottomColor: COLORS.goldPale,
    paddingVertical: 6,
    paddingHorizontal: 4,
    marginBottom: 14,
    fontFamily: FONTS.serif,
    fontSize: 15,
    color: COLORS.ink,
    textAlign: 'center',
  },
  choiceRow: { flexDirection: 'row', gap: 14, width: '100%' },
  choice: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: COLORS.goldSoft,
    backgroundColor: '#fffdf6',
    alignItems: 'center',
  },
  choiceYesSelected: { backgroundColor: COLORS.olive, borderColor: COLORS.olive },
  choiceNoSelected: { backgroundColor: COLORS.rose, borderColor: COLORS.rose },
  choiceText: { fontFamily: FONTS.display, fontSize: 17, letterSpacing: 2, color: COLORS.gold },
  choiceTextSelected: { color: COLORS.cream },
  confirm: {
    fontFamily: FONTS.serifItalic,
    fontSize: 13,
    color: COLORS.oliveSoft,
    textAlign: 'center',
    marginTop: 12,
    lineHeight: 19,
    paddingHorizontal: 8,
  },
  btn: {
    marginTop: 14,
    borderWidth: 1,
    borderColor: COLORS.gold,
    borderRadius: 24,
    paddingVertical: 10,
    paddingHorizontal: 22,
    backgroundColor: '#fffdf6',
    alignItems: 'center',
  },
  btnText: { fontFamily: FONTS.serifSemi, fontSize: 14, color: COLORS.gold, letterSpacing: 0.5 },
  btnSub: { fontFamily: FONTS.serif, fontSize: 11, color: COLORS.muted, marginTop: 3 },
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
