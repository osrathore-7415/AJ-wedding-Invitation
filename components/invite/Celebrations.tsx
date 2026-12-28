import React, { useState } from 'react';
import {
  Image,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';
import { COLORS, FONTS } from '@/constants/theme';
import { Reveal } from './Reveal';

type Function = {
  id: string;
  title: string;
  date: string;
  ordinal: string;
  weekday: string;
  time: string;
  venue: string;
  theme: string;
  colors: string[];
  art: any;
  artStyle?: object;
};

const FUNCTIONS: Function[] = [
  {
    id: 'mehndi',
    ordinal: '28TH',
    title: 'MEHNDI',
    date: '28th January 2027',
    weekday: 'Thursday',
    time: '11 am onwards',
    venue: "Rathore's House, Dhawari Lane No. 5, Satna, Madhya Pradesh",
    theme: 'Shades of green',
    colors: ['#55603f', '#7c8763', '#a8b48c'],
    art: require('@/assets/invite/mehndi_art.png'),
    artStyle: { position: 'absolute', right: 4, top: 6, width: 70, height: 190 },
  },
  {
    id: 'tilak',
    ordinal: '29TH',
    title: 'TILAK',
    date: '29th January 2027',
    weekday: 'Friday',
    time: '7 pm onwards',
    venue: 'City Park Resort, Satna, Madhya Pradesh',
    theme: 'Royal pastels',
    colors: ['#a8b6d9', '#e3c9d6', '#b6c9a8'],
    art: require('@/assets/invite/flowers_scroll_tl.png'),
    artStyle: { position: 'absolute', right: 0, top: 0, width: 84, height: 120 },
  },
  {
    id: 'haldi',
    ordinal: '30TH',
    title: 'HALDI',
    date: '30th January 2027',
    weekday: 'Saturday',
    time: '12 pm onwards',
    venue: "Rathore's House, Dhawari Lane No. 5, Satna, Madhya Pradesh",
    theme: 'Yellow & white',
    colors: ['#e8c447', '#f4e7b8', '#d9a441'],
    art: require('@/assets/invite/haldi_art.png'),
    artStyle: { position: 'absolute', right: 0, top: 0, width: 86, height: 140 },
  },
  {
    id: 'sangeet',
    ordinal: '30TH',
    title: 'SANGEET',
    date: '30th January 2027',
    weekday: 'Saturday',
    time: '6 pm onwards',
    venue: 'City Park Resort, Satna, Madhya Pradesh',
    theme: 'Jewel tones',
    colors: ['#8e2f5f', '#1f6f8b', '#d4af37'],
    art: require('@/assets/invite/sangeet_art.png'),
    artStyle: { position: 'absolute', left: 6, top: 8, width: 78, height: 150 },
  },
  {
    id: 'shubh',
    ordinal: '31ST',
    title: 'SHUBH VIVAH',
    date: '31st January 2027',
    weekday: 'Sunday',
    time: '7 pm onwards',
    venue: 'City Park Resort, Satna, Madhya Pradesh',
    theme: 'Royal pastels',
    colors: ['#a8b6d9', '#e3c9d6', '#b6c9a8'],
    art: require('@/assets/invite/shubh_art.png'),
    artStyle: { position: 'absolute', left: 4, top: 4, width: 54, height: 132 },
  },
];

function ThemePill({ colors, theme }: { colors: string[]; theme: string }) {
  return (
    <View style={styles.pill}>
      <View style={styles.dots}>
        {colors.map((c) => (
          <View key={c} style={[styles.dot, { backgroundColor: c }]} />
        ))}
      </View>
      <Text style={styles.pillText}>{theme}</Text>
    </View>
  );
}

function FunctionCard({ fn, onPress, width }: { fn: Function; onPress: () => void; width: number }) {
  return (
    <View style={{ width }}>
      <Pressable accessibilityRole="button" onPress={onPress} style={[styles.card, { width }]}>
        <Image source={fn.art} style={fn.artStyle} resizeMode="contain" />
        <View style={styles.cardBody}>
          <Text style={styles.ordinal}>{fn.ordinal}</Text>
          <Text style={styles.cardDate}>{fn.date}</Text>
          <Text style={styles.cardTitle}>{fn.title}</Text>
          <Text style={styles.cardMeta}>{fn.time}</Text>
          <Text style={styles.cardMeta}>{fn.venue}</Text>
        </View>
      </Pressable>
      <View style={styles.themeUnder}>
        <Text style={styles.themeUnderTitle}>{fn.title}</Text>
        <View style={styles.themeUnderRow}>
          <View style={styles.dots}>
            {fn.colors.map((c) => (
              <View key={c} style={[styles.dot, { backgroundColor: c }]} />
            ))}
          </View>
          <Text style={styles.themeUnderText}>{fn.theme}</Text>
        </View>
      </View>
    </View>
  );
}

export function CelebrationsRow() {
  const [open, setOpen] = useState<Function | null>(null);
  const { width: winW } = useWindowDimensions();
  const cardW = Math.min(winW * 0.56, 230);
  const cardH = cardW * (16 / 9);

  return (
    <Reveal style={styles.revealWrap}>
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>THE CELEBRATIONS</Text>
        <Text style={styles.sectionSub}>Swipe sideways · tap a card to open it</Text>
        <View style={styles.hScroll}>
          <ScrollView
            horizontal
            style={styles.hScrollInner}
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.row}
          >
            {FUNCTIONS.map((fn) => (
              <FunctionCard key={fn.id} fn={fn} width={cardW} onPress={() => setOpen(fn)} />
            ))}
          </ScrollView>
        </View>

        <Modal visible={!!open} transparent animationType="fade" onRequestClose={() => setOpen(null)}>
          <Pressable style={styles.backdrop} onPress={() => setOpen(null)}>
            {open && (
              <Pressable style={[styles.fullCard, { height: cardH * 1.5 }]} onPress={() => undefined}>
                <Pressable style={styles.close} onPress={() => setOpen(null)} accessibilityRole="button">
                  <Text style={styles.closeText}>Close</Text>
                </Pressable>
                <Image source={open.art} style={open.artStyle} resizeMode="contain" />
                <View style={styles.fullBody}>
                  <Text style={styles.fullKicker}>CELEBRATION</Text>
                  <Text style={styles.fullTitle}>{open.title}</Text>
                  <Text style={styles.fullDate}>{open.date}</Text>
                  <Text style={styles.fullMeta}>{open.weekday}</Text>
                  <Text style={styles.fullMeta}>{open.time}</Text>
                  <Text style={styles.fullMeta}>Venue: {open.venue}</Text>
                  <View style={{ marginTop: 18 }}>
                    <ThemePill colors={open.colors} theme={open.theme} />
                  </View>
                </View>
              </Pressable>
            )}
          </Pressable>
        </Modal>
      </View>
    </Reveal>
  );
}

const styles = StyleSheet.create({
  revealWrap: { width: '100%', alignSelf: 'stretch' },
  section: { alignItems: 'center', width: '100%' },
  sectionTitle: {
    fontFamily: FONTS.display,
    fontSize: 16,
    letterSpacing: 3,
    color: COLORS.ink,
    marginBottom: 4,
  },
  sectionSub: {
    fontFamily: FONTS.serifItalic,
    fontSize: 13,
    color: COLORS.muted,
    marginBottom: 14,
  },
  hScroll: { width: '100%', maxWidth: '100%', alignSelf: 'stretch', overflow: 'hidden' },
  hScrollInner: { flexGrow: 0, flexShrink: 1 },
  row: { paddingHorizontal: 20, gap: 14, paddingVertical: 6, alignItems: 'flex-start' },
  card: {
    height: 340,
    backgroundColor: COLORS.cream,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: COLORS.goldPale,
    padding: 14,
    justifyContent: 'flex-end',
    overflow: 'hidden',
    shadowColor: COLORS.cardShadow,
    shadowOpacity: 0.4,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 5 },
    elevation: 4,
  },
  cardBody: { marginTop: 150, marginBottom: 10 },
  ordinal: {
    fontFamily: FONTS.displayBold,
    fontSize: 17,
    lineHeight: 26,
    color: COLORS.goldSoft,
    textAlign: 'center',
  },
  cardDate: {
    fontFamily: FONTS.serifSemi,
    fontSize: 11,
    lineHeight: 18,
    color: COLORS.muted,
    textAlign: 'center',
    letterSpacing: 1,
    marginBottom: 6,
  },
  cardTitle: {
    fontFamily: FONTS.display,
    fontSize: 17,
    lineHeight: 26,
    color: COLORS.ink,
    textAlign: 'center',
    marginBottom: 8,
  },
  cardMeta: {
    fontFamily: FONTS.serif,
    fontSize: 11.5,
    color: COLORS.olive,
    textAlign: 'center',
    lineHeight: 17,
  },
  themeUnder: { alignItems: 'center', marginTop: 10 },
  themeUnderTitle: {
    fontFamily: FONTS.display,
    fontSize: 12,
    letterSpacing: 2,
    color: COLORS.ink,
    marginBottom: 5,
  },
  themeUnderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.goldSoft,
    borderRadius: 20,
    paddingVertical: 4,
    paddingHorizontal: 10,
    backgroundColor: COLORS.cream,
  },
  themeUnderText: {
    fontFamily: FONTS.serifSemi,
    fontSize: 11,
    color: COLORS.gold,
    letterSpacing: 0.3,
  },
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.goldSoft,
    borderRadius: 20,
    paddingVertical: 5,
    paddingHorizontal: 10,
    backgroundColor: '#fffdf6',
  },
  dots: { flexDirection: 'row', marginRight: 7 },
  dot: { width: 9, height: 9, borderRadius: 5, marginRight: 3, borderWidth: 0.5, borderColor: 'rgba(0,0,0,0.15)' },
  pillText: { fontFamily: FONTS.serifSemi, fontSize: 11, color: COLORS.gold, letterSpacing: 0.3 },
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(40,44,32,0.72)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  fullCard: {
    width: '100%',
    maxWidth: 380,
    backgroundColor: COLORS.cream,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.goldPale,
    padding: 24,
    overflow: 'hidden',
  },
  close: {
    position: 'absolute',
    top: 12,
    right: 14,
    zIndex: 5,
    borderWidth: 1,
    borderColor: COLORS.goldSoft,
    borderRadius: 16,
    paddingVertical: 4,
    paddingHorizontal: 12,
    backgroundColor: '#fffdf6',
  },
  closeText: { fontFamily: FONTS.serifSemi, fontSize: 12, color: COLORS.gold },
  fullBody: { alignItems: 'center', marginTop: 40, flex: 1, justifyContent: 'center' },
  fullKicker: {
    fontFamily: FONTS.serifBold,
    fontSize: 12,
    letterSpacing: 4,
    color: COLORS.gold,
  },
  fullTitle: { fontFamily: FONTS.display, fontSize: 24, color: COLORS.ink, marginVertical: 10 },
  fullDate: { fontFamily: FONTS.serifSemi, fontSize: 15, color: COLORS.olive, marginBottom: 2 },
  fullMeta: {
    fontFamily: FONTS.serif,
    fontSize: 14,
    color: COLORS.oliveSoft,
    textAlign: 'center',
    lineHeight: 22,
  },
});
