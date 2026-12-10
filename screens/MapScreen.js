import React, { useState } from 'react';
import { Text, Image, Pressable, StyleSheet, View } from 'react-native';
import {
  Gesture,
  GestureDetector,
  GestureHandlerRootView,
} from 'react-native-gesture-handler';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
} from 'react-native-reanimated';

// One entry per floor. require() needs fixed file names.
const FLOORS = [
  { key: 1, label: '1st', image: require('../assets/maps/1st.png') },
  { key: 2, label: '2nd', image: require('../assets/maps/2nd.png') },
  { key: 3, label: '3rd', image: require('../assets/maps/3rd.png') },
  { key: 4, label: '4th', image: require('../assets/maps/4th.png') },
];

const MIN_SCALE = 1;
const MAX_SCALE = 5;

const clamp = (value, min, max) => {
  'worklet';
  return Math.min(Math.max(value, min), max);
};

export default function MapScreen({ onPrevious }) {
  const [floor, setFloor] = useState(FLOORS[0]);

  const scale = useSharedValue(1);
  const savedScale = useSharedValue(1);
  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);
  const savedX = useSharedValue(0);
  const savedY = useSharedValue(0);
  const boxW = useSharedValue(0);
  const boxH = useSharedValue(0);

  const resetZoom = () => {
    scale.value = 1;
    savedScale.value = 1;
    translateX.value = 0;
    translateY.value = 0;
    savedX.value = 0;
    savedY.value = 0;
  };

  const selectFloor = (f) => {
    resetZoom();
    setFloor(f);
  };

  const pinch = Gesture.Pinch()
    .onUpdate((e) => {
      scale.value = clamp(savedScale.value * e.scale, MIN_SCALE, MAX_SCALE);
      const maxX = (boxW.value * scale.value - boxW.value) / 2;
      const maxY = (boxH.value * scale.value - boxH.value) / 2;
      translateX.value = clamp(translateX.value, -maxX, maxX);
      translateY.value = clamp(translateY.value, -maxY, maxY);
    })
    .onEnd(() => {
      savedScale.value = scale.value;
      savedX.value = translateX.value;
      savedY.value = translateY.value;
    });

  const pan = Gesture.Pan()
    .onUpdate((e) => {
      const maxX = (boxW.value * scale.value - boxW.value) / 2;
      const maxY = (boxH.value * scale.value - boxH.value) / 2;
      translateX.value = clamp(savedX.value + e.translationX, -maxX, maxX);
      translateY.value = clamp(savedY.value + e.translationY, -maxY, maxY);
    })
    .onEnd(() => {
      savedX.value = translateX.value;
      savedY.value = translateY.value;
    });

  const doubleTap = Gesture.Tap()
    .numberOfTaps(2)
    .onEnd(() => {
      if (scale.value > 1) {
        scale.value = withTiming(1);
        translateX.value = withTiming(0);
        translateY.value = withTiming(0);
        savedScale.value = 1;
        savedX.value = 0;
        savedY.value = 0;
      } else {
        scale.value = withTiming(2.5);
        savedScale.value = 2.5;
      }
    });

  const gesture = Gesture.Exclusive(
    doubleTap,
    Gesture.Simultaneous(pinch, pan)
  );

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: translateX.value },
      { translateY: translateY.value },
      { scale: scale.value },
    ],
  }));

  return (
    <GestureHandlerRootView style={styles.container}>
      <Text style={styles.title}>Floor Maps</Text>
      <Text style={styles.subtitle}>
        Earl K. Long Library · {floor.label} Floor
      </Text>
      <Text style={styles.hint}>
        Pinch to zoom · drag to move · double-tap to reset
      </Text>

      <View style={styles.mapRow}>
        {/* MAP */}
        <View
          style={styles.mapContainer}
          onLayout={(e) => {
            boxW.value = e.nativeEvent.layout.width;
            boxH.value = e.nativeEvent.layout.height;
          }}
        >
          <GestureDetector gesture={gesture}>
            <Animated.View style={[styles.mapWrapper, animatedStyle]}>
              <Image
                source={floor.image}
                style={styles.map}
                resizeMode="contain"
              />
            </Animated.View>
          </GestureDetector>
        </View>

        {/* FLOOR BUTTONS */}
        <View style={styles.floorButtons}>
          {FLOORS.map((f) => {
            const active = f.key === floor.key;
            return (
              <Pressable
                key={f.key}
                style={[styles.floorButton, active && styles.floorButtonActive]}
                onPress={() => selectFloor(f)}
              >
                <Text
                  style={[
                    styles.floorButtonText,
                    active && styles.floorButtonTextActive,
                  ]}
                >
                  {f.label}
                </Text>
              </Pressable>
            );
          })}
        </View>
      </View>

      <Pressable style={styles.button} onPress={onPrevious}>
        <Text style={styles.buttonText}>Previous</Text>
      </Pressable>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#89CFF0',
    alignItems: 'center',
    padding: 20,
    paddingTop: 60,
  },

  title: {
    fontSize: 27,
    fontWeight: 'bold',
    color: '#000',
  },

  subtitle: {
    fontSize: 17,
    marginTop: 8,
  },

  hint: {
    fontSize: 13,
    marginTop: 6,
    color: '#334155',
  },

  mapRow: {
    flex: 1,
    flexDirection: 'row',
    width: '100%',
    marginTop: 15,
    gap: 10,
  },

  mapContainer: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 12,
    overflow: 'hidden',
  },

  mapWrapper: {
    flex: 1,
  },

  map: {
    width: '100%',
    height: '100%',
  },

  floorButtons: {
    justifyContent: 'center',
    gap: 10,
  },

  floorButton: {
    width: 54,
    paddingVertical: 14,
    borderRadius: 10,
    backgroundColor: '#fff',
    alignItems: 'center',
  },

  floorButtonActive: {
    backgroundColor: '#000',
  },

  floorButtonText: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#000',
  },

  floorButtonTextActive: {
    color: '#fff',
  },

  button: {
    backgroundColor: '#000',
    paddingVertical: 14,
    paddingHorizontal: 40,
    borderRadius: 10,
    marginTop: 15,
    marginBottom: 10,
  },

  buttonText: {
    color: '#fff',
    fontSize: 17,
    fontWeight: 'bold',
  },
});