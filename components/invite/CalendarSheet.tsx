import React from 'react';
import { Linking, Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import { COLORS, FONTS } from '@/constants/theme';

export const WEDDING = {
  title: 'Wedding of Anjnesh & Avantika',
  date: '31st January 2027 (Sunday)',
  time: '7 pm onwards',
  venue: 'City Park Resort, Satna, Madhya Pradesh 485001',
  details:
    'With the blessings of Late Shri Shatrunjay Pratap Singh Rathore & Smt. Krishna Singh. ' +
    'Shri Ajay Singh Rathore & Smt. Geeta Singh request your gracious presence at the wedding of Anjnesh & Avantika.',
  // 31 Jan 2027, 19:00 IST -> 13:30 UTC ; ends 22:00 IST -> 16:30 UTC
  startUtc: '20270131T133000Z',
  endUtc: '20270131T163000Z',
};

export function googleCalendarUrl() {
  return (
    'https://calendar.google.com/calendar/render?action=TEMPLATE' +
    '&text=' + encodeURIComponent(WEDDING.title) +
    '&dates=' + WEDDING.startUtc + '/' + WEDDING.endUtc +
    '&details=' + encodeURIComponent(WEDDING.details) +
    '&location=' + encodeURIComponent(WEDDING.venue) +
    '&ctz=Asia/Kolkata'
  );
}

export function CalendarSheet({ visible, onClose }: { visible: boolean; onClose: () => void }) {
  const add = () => {
    Linking.openURL(googleCalendarUrl()).catch(() => undefined);
  };

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <Pressable style={styles.backdrop} onPress={onClose}>
        <Pressable style={styles.sheet} onPress={() => undefined}>
          <Pressable style={styles.close} onPress={onClose} accessibilityRole="button">
            <Text style={styles.closeText}>Close</Text>
          </Pressable>

          <Text style={styles.kicker}>SAVE THE DATE</Text>
          <Text style={styles.title}>{WEDDING.title}</Text>

          <View style={styles.rows}>
            <View style={styles.row}>
              <Text style={styles.label}>Date</Text>
              <Text style={styles.value}>{WEDDING.date}</Text>
            </View>
            <View style={styles.row}>
              <Text style={styles.label}>Time</Text>
              <Text style={styles.value}>{WEDDING.time}</Text>
            </View>
            <View style={styles.row}>
              <Text style={styles.label}>Venue</Text>
              <Text style={styles.value}>{WEDDING.venue}</Text>
            </View>
          </View>

          <Pressable style={styles.btn} onPress={add} accessibilityRole="button">
            <Text style={styles.btnText}>Add to Google Calendar</Text>
          </Pressable>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(40,44,32,0.74)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 22,
  },
  sheet: {
    width: '100%',
    maxWidth: 380,
    backgroundColor: COLORS.cream,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.goldPale,
    padding: 24,
    paddingTop: 30,
  },
  close: {
    position: 'absolute',
    top: 12,
    right: 14,
    borderWidth: 1,
    borderColor: COLORS.goldSoft,
    borderRadius: 16,
    paddingVertical: 4,
    paddingHorizontal: 12,
    backgroundColor: '#fffdf6',
  },
  closeText: { fontFamily: FONTS.serifSemi, fontSize: 12, color: COLORS.gold },
  kicker: {
    fontFamily: FONTS.serifBold,
    fontSize: 11,
    letterSpacing: 4,
    color: COLORS.gold,
    textAlign: 'center',
  },
  title: {
    fontFamily: FONTS.display,
    fontSize: 20,
    lineHeight: 30,
    color: COLORS.ink,
    textAlign: 'center',
    marginTop: 8,
    marginBottom: 16,
  },
  rows: { marginBottom: 18 },
  row: {
    borderBottomWidth: 1,
    borderBottomColor: COLORS.goldPale,
    paddingVertical: 8,
  },
  label: {
    fontFamily: FONTS.serifBold,
    fontSize: 11,
    letterSpacing: 2,
    color: COLORS.muted,
  },
  value: {
    fontFamily: FONTS.serif,
    fontSize: 15,
    color: COLORS.ink,
    lineHeight: 22,
    marginTop: 2,
  },
  btn: {
    borderWidth: 1,
    borderColor: COLORS.gold,
    borderRadius: 26,
    paddingVertical: 12,
    paddingHorizontal: 20,
    backgroundColor: '#fffdf6',
    alignItems: 'center',
  },
  btnText: { fontFamily: FONTS.serifSemi, fontSize: 15, color: COLORS.gold, letterSpacing: 0.5 },
});
