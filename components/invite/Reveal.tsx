import React, { createContext, useContext, useMemo, useRef, useState, useEffect, useCallback } from 'react';
import { Animated, Dimensions, Easing, View, StyleProp, ViewStyle } from 'react-native';
import { COLORS, CARD } from '@/constants/theme';

type ScrollCtx = {
  scrollY: number;
  viewport: number;
  register: (id: string, y: number) => void;
  reveal: (id: string) => boolean;
  setScrollY: (y: number) => void;
};

const Ctx = createContext<ScrollCtx>({
  scrollY: 0,
  viewport: Dimensions.get('window').height,
  register: () => {},
  reveal: () => false,
  setScrollY: () => {},
});

export function useScrollReveal() {
  return useContext(Ctx);
}

export function ScrollProvider({ children }: { children: React.ReactNode }) {
  const [scrollY, setScrollYState] = useState(0);
  const positions = useRef<Record<string, number>>({});
  const shown = useRef<Record<string, boolean>>({});
  const viewport = Dimensions.get('window').height;

  const register = useCallback((id: string, y: number) => {
    positions.current[id] = y;
  }, []);

  const reveal = useCallback(
    (id: string) => {
      if (shown.current[id]) return true;
      const y = positions.current[id];
      if (y === undefined) return false;
      if (scrollY + viewport * 0.8 > y) {
        shown.current[id] = true;
        return true;
      }
      return false;
    },
    [scrollY, viewport]
  );

  const setScrollY = useCallback((y: number) => setScrollYState(y), []);

  const value = useMemo(
    () => ({ scrollY, viewport, register, reveal, setScrollY }),
    [scrollY, viewport, register, reveal, setScrollY]
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

type RevealProps = {
  children: React.ReactNode;
  from?: number;
  duration?: number;
  delay?: number;
  scale?: boolean;
  style?: StyleProp<ViewStyle>;
};

export function Reveal({ children, from = 26, duration = 900, delay = 0, scale = true, style }: RevealProps) {
  const { scrollY, viewport, register, reveal } = useScrollReveal();
  const id = useMemo(() => `r${Math.random().toString(36).slice(2)}`, []);
  const [y, setY] = useState<number | undefined>(undefined);
  const anim = useRef(new Animated.Value(0)).current;
  const started = useRef(false);

  useEffect(() => {
    if (y === undefined) return;
    register(id, y);
  }, [y, id, register]);

  useEffect(() => {
    if (started.current || y === undefined) return;
    if (reveal(id)) {
      started.current = true;
      Animated.timing(anim, {
        toValue: 1,
        duration,
        delay,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }).start();
    }
  }, [scrollY, viewport, y, id, reveal, anim, delay, duration]);

  const translateY = anim.interpolate({ inputRange: [0, 1], outputRange: [from, 0] });
  const scaleV = anim.interpolate({ inputRange: [0, 1], outputRange: [scale ? 0.94 : 1, 1] });
  const opacity = anim.interpolate({ inputRange: [0, 1], outputRange: [0, 1] });

  return (
    <Animated.View
      onLayout={(e) => setY(e.nativeEvent.layout.y)}
      style={[{ opacity, transform: [{ translateY }, { scale: scaleV }] }, style]}
    >
      {children}
    </Animated.View>
  );
}

export function InvitationCard({
  children,
  style,
  ratio = CARD.ratio,
  width,
}: {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  ratio?: number;
  width?: number;
}) {
  const screenW = Dimensions.get('window').width;
  const w = width ?? Math.min(screenW - 32, CARD.maxWidth);
  const h = w * ratio;
  return (
    <View
      style={[
        {
          width: w,
          height: h,
          backgroundColor: COLORS.cream,
          borderRadius: 10,
          overflow: 'hidden',
          borderWidth: 1,
          borderColor: COLORS.goldPale,
          shadowColor: COLORS.cardShadow,
          shadowOpacity: 0.45,
          shadowRadius: 16,
          shadowOffset: { width: 0, height: 8 },
          elevation: 6,
        },
        style,
      ]}
    >
      {children}
    </View>
  );
}
