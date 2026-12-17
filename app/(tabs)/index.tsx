import React, { useCallback } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { COLORS, FONTS } from '@/constants/theme';
import { ScrollProvider, useScrollReveal } from '@/components/invite/Reveal';
import { PetalRainProvider } from '@/components/invite/PetalRain';
import { GaneshCard } from '@/components/invite/GaneshCard';
import { ScrollCard } from '@/components/invite/ScrollCard';
import { BlessingsCard } from '@/components/invite/BlessingsCard';
import { FamiliesCard } from '@/components/invite/FamiliesCard';
import { CelebrationsRow } from '@/components/invite/Celebrations';
import { PhotoStrip } from '@/components/invite/PhotoStrip';
import { WishesCard } from '@/components/invite/WishesCard';
import { SharePhotosCard } from '@/components/invite/SharePhotosCard';
import { RsvpCard } from '@/components/invite/RsvpCard';
import { VenueCard } from '@/components/invite/VenueCard';

function Invitation() {
  const { setScrollY } = useScrollReveal();
  const onScroll = useCallback(
    (e: any) => setScrollY(e.nativeEvent.contentOffset.y),
    [setScrollY]
  );

  return (
    <View style={styles.root}>
      <StatusBar style="dark" />
      <ScrollView
        onScroll={onScroll}
        scrollEventThrottle={32}
        showsVerticalScrollIndicator={false}
        style={styles.page}
        contentContainerStyle={styles.content}
      >
        <View style={styles.header}>
          <Text style={styles.headerSmall}>THE WEDDING OF</Text>
          <Text style={styles.headerBig}>Anjnesh &amp; Avantika</Text>
          <Text style={styles.headerDate}>31st January 2027 · City Park Resort, Satna</Text>
        </View>

        <GaneshCard />
        <ScrollCard />
        <BlessingsCard />
        <FamiliesCard />
        <CelebrationsRow />
        <PhotoStrip />
        <WishesCard />
        <SharePhotosCard />
        <RsvpCard />
        <VenueCard />

        <View style={styles.footer}>
          <Text style={styles.footerText}>With love, from the Rathore family</Text>
          <Text style={styles.footerSmall}>ॐ शुभ विवाह ॥</Text>
        </View>
      </ScrollView>
    </View>
  );
}

export default function InvitationScreen() {
  return (
    <PetalRainProvider>
      <ScrollProvider>
        <Invitation />
      </ScrollProvider>
    </PetalRainProvider>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.cream },
  page: { width: '100%', flexGrow: 0 },
  content: { paddingVertical: 28, paddingHorizontal: 16, gap: 26, alignItems: 'center' },
  header: { alignItems: 'center', marginBottom: 6 },
  headerSmall: {
    fontFamily: FONTS.serifBold,
    fontSize: 12,
    letterSpacing: 4,
    color: COLORS.gold,
  },
  headerBig: {
    fontFamily: FONTS.display,
    fontSize: 24,
    color: COLORS.ink,
    marginTop: 6,
  },
  headerDate: {
    fontFamily: FONTS.serifItalic,
    fontSize: 14,
    color: COLORS.muted,
    marginTop: 4,
    letterSpacing: 0.4,
  },
  footer: { alignItems: 'center', paddingVertical: 20 },
  footerText: { fontFamily: FONTS.serif, fontSize: 14, color: COLORS.oliveSoft },
  footerSmall: {
    fontFamily: FONTS.deva,
    fontSize: 15,
    color: COLORS.gold,
    marginTop: 8,
  },
});
