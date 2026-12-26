import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Animated, Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { COLORS, FONTS } from '@/constants/theme';
import { InvitationCard, Reveal } from './Reveal';

type UploadItem = {
  id: string;
  uri: string;
  progress: Animated.Value;
  done: boolean;
};

async function uploadPhoto(uri: string, onProgress: (p: number) => void): Promise<void> {
  onProgress(0.08);
  await new Promise((r) => setTimeout(r, 420));
  onProgress(0.42);
  await new Promise((r) => setTimeout(r, 520));
  onProgress(0.78);
  await new Promise((r) => setTimeout(r, 460));
  onProgress(1);
}

export function SharePhotosCard() {
  const [items, setItems] = useState<UploadItem[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [doneCount, setDoneCount] = useState(0);
  const mounted = useRef(true);

  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);

  const pick = useCallback(async () => {
    try {
      const perm = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (!perm.granted) {
        setError('Photo access is needed to add your pictures.');
        return;
      }
      const res = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        allowsMultipleSelection: true,
        selectionLimit: 10,
        quality: 0.8,
      });
      if (res.canceled || !res.assets?.length) return;
      setError(null);

      const added: UploadItem[] = res.assets.map((a, i) => ({
        id: `${Date.now()}-${i}-${a.uri}`,
        uri: a.uri,
        progress: new Animated.Value(0),
        done: false,
      }));
      setItems((prev) => [...prev, ...added]);

      for (const item of added) {
        const listener = item.progress.addListener(({ value }) => {
          if (value >= 1) {
            item.progress.removeListener(listener);
            if (mounted.current) {
              setItems((prev) =>
                prev.map((it) => (it.id === item.id ? { ...it, done: true } : it))
              );
              setDoneCount((c) => c + 1);
            }
          }
        });
        await uploadPhoto(item.uri, (p) => {
          Animated.timing(item.progress, {
            toValue: p,
            duration: 340,
            useNativeDriver: false,
          }).start();
        });
      }
    } catch (e) {
      setError('Could not open your photo library right now.');
    }
  }, []);

  const remove = (id: string) => {
    setItems((prev) => prev.filter((it) => it.id !== id));
    setDoneCount((c) => Math.max(0, c - 1));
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

          <Pressable style={styles.drop} onPress={pick} accessibilityRole="button">
            <Text style={styles.dropTitle}>Tap to add photos of the couple</Text>
            <Text style={styles.dropSub}>or drop them here</Text>
          </Pressable>

          {error && <Text style={styles.error}>{error}</Text>}

          {items.length > 0 && (
            <View style={styles.listWrap}>
              <Text style={styles.listHeading}>
                {doneCount} of {items.length} uploaded
              </Text>
              <ScrollView style={styles.list} nestedScrollEnabled showsVerticalScrollIndicator={false}>
                {items.map((item) => (
                  <View key={item.id} style={styles.item}>
                    <Image source={{ uri: item.uri }} style={styles.thumb} resizeMode="cover" />
                    <View style={styles.itemBody}>
                      <Text style={styles.itemName} numberOfLines={1}>
                        {item.done ? 'Added to the album' : 'Uploading…'}
                      </Text>
                      <View style={styles.track}>
                        <Animated.View
                          style={[
                            styles.fill,
                            {
                              width: item.progress.interpolate({
                                inputRange: [0, 1],
                                outputRange: ['0%', '100%'],
                              }),
                            },
                          ]}
                        />
                      </View>
                      <Text style={styles.percent}>
                        {item.done ? 'Uploaded' : 'Uploading to the album'}
                      </Text>
                    </View>

                    {item.done ? (
                      <View style={styles.tick}>
                        <Text style={styles.tickText}>✓</Text>
                      </View>
                    ) : (
                      <Pressable onPress={() => remove(item.id)} accessibilityRole="button">
                        <Text style={styles.remove}>Remove</Text>
                      </Pressable>
                    )}
                  </View>
                ))}
              </ScrollView>
            </View>
          )}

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
  body: { flex: 1, paddingHorizontal: 26, paddingTop: 76 },
  kicker: { fontFamily: FONTS.serifBold, fontSize: 11, letterSpacing: 3, color: COLORS.gold, textAlign: 'center' },
  title: { fontFamily: FONTS.display, fontSize: 20, color: COLORS.ink, marginTop: 6, marginBottom: 12, textAlign: 'center' },
  lead: {
    fontFamily: FONTS.serifItalic,
    fontSize: 14,
    color: COLORS.oliveSoft,
    textAlign: 'center',
    lineHeight: 21,
  },
  drop: {
    marginTop: 16,
    width: '100%',
    borderWidth: 1,
    borderColor: COLORS.goldSoft,
    borderRadius: 8,
    backgroundColor: '#fffdf6',
    paddingVertical: 22,
    alignItems: 'center',
  },
  dropTitle: { fontFamily: FONTS.serifSemi, fontSize: 14, color: COLORS.gold },
  dropSub: { fontFamily: FONTS.serifItalic, fontSize: 12, color: COLORS.muted, marginTop: 4 },
  error: { fontFamily: FONTS.serif, fontSize: 12, color: COLORS.rose, marginTop: 10, textAlign: 'center' },
  listWrap: { width: '100%', marginTop: 14 },
  listHeading: {
    fontFamily: FONTS.serifBold,
    fontSize: 11,
    letterSpacing: 2,
    color: COLORS.muted,
    marginBottom: 8,
    textAlign: 'center',
  },
  list: { maxHeight: 215 },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.goldPale,
    borderRadius: 6,
    backgroundColor: '#fffdf6',
    padding: 8,
    marginBottom: 8,
  },
  thumb: { width: 44, height: 44, borderRadius: 4 },
  itemBody: { flex: 1, marginLeft: 10, marginRight: 8 },
  itemName: { fontFamily: FONTS.serifSemi, fontSize: 13, color: COLORS.ink },
  track: {
    height: 5,
    borderRadius: 3,
    backgroundColor: COLORS.creamDeep,
    marginTop: 6,
    overflow: 'hidden',
  },
  fill: { height: 5, borderRadius: 3, backgroundColor: COLORS.gold },
  percent: { fontFamily: FONTS.serifItalic, fontSize: 10, color: COLORS.muted, marginTop: 4 },
  tick: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: COLORS.olive,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tickText: { color: '#fbf5e6', fontSize: 13, fontWeight: '700' },
  remove: { fontFamily: FONTS.serifItalic, fontSize: 11, color: COLORS.muted, textDecorationLine: 'underline' },
  lotusWrap: { marginTop: 'auto', marginBottom: 6, alignItems: 'center' },
  lotus: { width: 210, height: 64 },
});
