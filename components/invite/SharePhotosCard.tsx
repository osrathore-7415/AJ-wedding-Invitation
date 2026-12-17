import React, { useState } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { COLORS, FONTS } from '@/constants/theme';
import { InvitationCard, Reveal } from './Reveal';

export function SharePhotosCard() {
  const [picked, setPicked] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  const pick = async () => {
    try {
      const perm = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (!perm.granted) {
        setError('Photo access is needed to add your pictures.');
        return;
      }
      const res = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        quality: 0.8,
      });
      if (!res.canceled && res.assets?.[0]) {
        setPicked(res.assets[0]);
        setError(null);
      }
    } catch (e) {
      setError('Could not open your photo library right now.');
    }
  };

  return (
    <Reveal>
      <InvitationCard>
        <Image source={require('@/assets/invite/share_flowers.png')} style={styles.flowers} resizeMode="contain" />
        <View style={styles.body}>
          <Text style={styles.kicker}>FOR ANJNESH &amp; AVANTIKA</Text>
          <Text style={styles.title}>SHARE YOUR PHOTOS</Text>
          <Text style={styles.lead}>Clicked a lovely moment of the couple?</Text>
          <Text style={styles.lead}>Add it to the wedding album.</Text>

          {picked ? (
            <View style={styles.previewWrap}>
              <Image source={{ uri: picked.uri }} style={styles.preview} resizeMode="cover" />
              <Text style={styles.previewText}>Ready to share — thank you!</Text>
            </View>
          ) : (
            <Pressable style={styles.drop} onPress={pick} accessibilityRole="button">
              <Text style={styles.dropTitle}>Tap to add photos of the couple</Text>
              <Text style={styles.dropSub}>or drop them here</Text>
            </Pressable>
          )}

          {error && <Text style={styles.error}>{error}</Text>}

          <View style={styles.lotusWrap}>
            <Image source={require('@/assets/invite/share_lotus.png')} style={styles.lotus} resizeMode="contain" />
          </View>
        </View>
      </InvitationCard>
    </Reveal>
  );
}

const styles = StyleSheet.create({
  flowers: { position: 'absolute', top: 0, right: 0, width: 210, height: 90 },
  body: { flex: 1, paddingHorizontal: 26, paddingTop: 76, alignItems: 'center' },
  kicker: { fontFamily: FONTS.serifBold, fontSize: 11, letterSpacing: 3, color: COLORS.gold },
  title: { fontFamily: FONTS.display, fontSize: 20, color: COLORS.ink, marginTop: 6, marginBottom: 12 },
  lead: {
    fontFamily: FONTS.serifItalic,
    fontSize: 14,
    color: COLORS.oliveSoft,
    textAlign: 'center',
    lineHeight: 21,
  },
  drop: {
    marginTop: 18,
    width: '100%',
    borderWidth: 1,
    borderColor: COLORS.goldSoft,
    borderRadius: 8,
    backgroundColor: '#fffdf6',
    paddingVertical: 26,
    alignItems: 'center',
  },
  dropTitle: { fontFamily: FONTS.serifSemi, fontSize: 14, color: COLORS.gold },
  dropSub: { fontFamily: FONTS.serifItalic, fontSize: 12, color: COLORS.muted, marginTop: 4 },
  previewWrap: { marginTop: 18, alignItems: 'center' },
  preview: { width: 150, height: 200, borderRadius: 8, borderWidth: 1, borderColor: COLORS.goldPale },
  previewText: { fontFamily: FONTS.serifItalic, fontSize: 12, color: COLORS.olive, marginTop: 8 },
  error: { fontFamily: FONTS.serif, fontSize: 12, color: COLORS.rose, marginTop: 10, textAlign: 'center' },
  lotusWrap: { marginTop: 'auto', marginBottom: 10, alignItems: 'center' },
  lotus: { width: 240, height: 74 },
});
