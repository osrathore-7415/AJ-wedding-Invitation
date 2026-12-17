import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { Animated, Easing, StyleSheet, useWindowDimensions, View } from 'react-native';

type PetalCtx = { startPetals: () => void };

const Ctx = createContext<PetalCtx>({ startPetals: () => {} });

export function usePetalRain() {
  return useContext(Ctx);
}

type Petal = {
  id: number;
  left: `${number}%`;
  delay: number;
  duration: number;
  size: number;
  sway: number;
  spin: number;
  kind: 'rose' | 'lotus';
  tint: string;
};

const ROSE_TINTS = ['#e9a7bd', '#db8fa8', '#f2c0cf', '#c76f8d'];
const LOTUS_TINTS = ['#e8b7d2', '#f3d3e3', '#d8a4c4'];

function PetalView({ petal, height }: { petal: Petal; height: number }) {
  const anim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const animation = Animated.timing(anim, {
      toValue: 1,
      duration: petal.duration,
      delay: petal.delay,
      easing: Easing.linear,
      useNativeDriver: true,
    });
    animation.start();
    return () => animation.stop();
  }, [anim, petal]);

  const translateY = anim.interpolate({
    inputRange: [0, 1],
    outputRange: [-140, height + 90],
  });
  const translateX = anim.interpolate({
    inputRange: [0, 0.5, 1],
    outputRange: [0, petal.sway, -petal.sway * 0.6],
  });
  const rotate = anim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', `${petal.spin}deg`],
  });
  const opacity = anim.interpolate({
    inputRange: [0, 0.08, 0.85, 1],
    outputRange: [0, 0.95, 0.95, 0],
  });

  return (
    <Animated.View
      pointerEvents="none"
      style={[
        styles.petal,
        {
          left: petal.left,
          opacity,
          transform: [{ translateY }, { translateX }, { rotate }],
        },
      ]}
    >
      <View
        style={[
          petal.kind === 'rose' ? styles.rose : styles.lotus,
          {
            width: petal.size,
            height: petal.size * (petal.kind === 'rose' ? 1.25 : 1.6),
            backgroundColor: petal.tint,
          },
        ]}
      />
    </Animated.View>
  );
}

export function PetalRainProvider({ children }: { children: React.ReactNode }) {
  const { height } = useWindowDimensions();
  const [petals, setPetals] = useState<Petal[]>([]);
  const counter = useRef(0);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  const clearTimers = () => {
    timers.current.forEach((t) => clearTimeout(t));
    timers.current = [];
  };

  useEffect(() => clearTimers, []);

  const startPetals = useCallback(() => {
    clearTimers();
    const created: Petal[] = [];
    const count = 26;
    for (let i = 0; i < count; i++) {
      const isLotus = i % 3 === 0;
      created.push({
        id: counter.current++,
        left: `${Math.random() * 100}%` as `${number}%`,
        delay: i * 45 + Math.random() * 350,
        duration: 5600 + Math.random() * 1400,
        size: isLotus ? 11 + Math.random() * 8 : 9 + Math.random() * 7,
        sway: 30 + Math.random() * 70,
        spin: 240 + Math.random() * 360,
        kind: isLotus ? 'lotus' : 'rose',
        tint: (isLotus ? LOTUS_TINTS : ROSE_TINTS)[Math.floor(Math.random() * (isLotus ? LOTUS_TINTS.length : ROSE_TINTS.length))],
      });
    }
    setPetals(created);
    timers.current.push(setTimeout(() => setPetals([]), 7000));
  }, []);

  const value = useMemo(() => ({ startPetals }), [startPetals]);

  return (
    <Ctx.Provider value={value}>
      <View style={{ flex: 1 }}>
        {children}
        {petals.length > 0 && (
          <View pointerEvents="none" style={styles.overlay}>
            {petals.map((p) => (
              <PetalView key={p.id} petal={p} height={height} />
            ))}
          </View>
        )}
      </View>
    </Ctx.Provider>
  );
}

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 100,
    elevation: 100,
  },
  petal: { position: 'absolute', top: 0 },
  rose: {
    borderTopLeftRadius: 60,
    borderTopRightRadius: 60,
    borderBottomLeftRadius: 60,
    borderBottomRightRadius: 60,
    opacity: 0.92,
  },
  lotus: {
    borderTopLeftRadius: 60,
    borderTopRightRadius: 60,
    borderBottomLeftRadius: 12,
    borderBottomRightRadius: 12,
    opacity: 0.9,
  },
});
