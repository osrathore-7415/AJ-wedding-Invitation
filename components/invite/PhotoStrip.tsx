import React, { useState } from 'react';
import { Image, Modal, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { COLORS, FONTS } from '@/constants/theme';
import { Reveal } from './Reveal';

const PHOTOS = [
  require('@/assets/invite/photo1.png'),
  require('@/assets/invite/photo2.png'),
  require('@/assets/invite/photo3.png'),
  require('@/assets/invite/photo4.png'),
  require('@/assets/invite/photo5.png'),
  require('@/assets/invite/photo6.png'),
];

export function PhotoStrip() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <Reveal>
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>PRE-WEDDING SHOOT</Text>
        <Text style={styles.sectionSub}>Swipe sideways · tap a photo to open it</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.row}>
          {PHOTOS.map((p, i) => (
            <Pressable key={i} onPress={() => setOpen(i)} accessibilityRole="button">
              <Image source={p} style={styles.photo} resizeMode="cover" />
            </Pressable>
          ))}
        </ScrollView>

        <Modal visible={open !== null} transparent animationType="fade" onRequestClose={() => setOpen(null)}>
          <Pressable style={styles.backdrop} onPress={() => setOpen(null)}>
            {open !== null && (
              <Image source={PHOTOS[open]} style={styles.full} resizeMode="contain" />
            )}
          </Pressable>
        </Modal>
      </View>
    </Reveal>
  );
}

const styles = StyleSheet.create({
  section: { alignItems: 'center' },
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
  row: { paddingHorizontal: 20, gap: 10, paddingVertical: 4 },
  photo: { width: 118, height: 168, borderRadius: 6, borderWidth: 1, borderColor: COLORS.goldPale },
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(40,44,32,0.88)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
  },
  full: { width: '100%', height: '70%', borderRadius: 8 },
});
