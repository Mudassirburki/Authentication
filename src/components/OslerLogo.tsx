import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Colors } from '../theme/colors';

interface OslerLogoProps {
  size?: number;
}

/**
 * 4-petal medical cross / clover mark inspired by the Osler Telehealth UI,
 * built purely with core React Native View primitives.
 */
export function OslerLogo({ size = 44 }: OslerLogoProps) {
  const petalLength = size * 0.36;
  const petalThickness = size * 0.28;
  const radius = petalThickness / 2;

  return (
    <View style={[styles.wrapper, { width: size, height: size }]}>
      {/* Top petal */}
      <View
        style={[
          styles.petal,
          {
            width: petalThickness,
            height: petalLength,
            borderRadius: radius,
            top: 0,
            left: (size - petalThickness) / 2,
          },
        ]}
      />
      {/* Bottom petal */}
      <View
        style={[
          styles.petal,
          {
            width: petalThickness,
            height: petalLength,
            borderRadius: radius,
            bottom: 0,
            left: (size - petalThickness) / 2,
          },
        ]}
      />
      {/* Left petal */}
      <View
        style={[
          styles.petal,
          {
            width: petalLength,
            height: petalThickness,
            borderRadius: radius,
            left: 0,
            top: (size - petalThickness) / 2,
          },
        ]}
      />
      {/* Right petal */}
      <View
        style={[
          styles.petal,
          {
            width: petalLength,
            height: petalThickness,
            borderRadius: radius,
            right: 0,
            top: (size - petalThickness) / 2,
          },
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    position: 'relative',
  },
  petal: {
    position: 'absolute',
    backgroundColor: Colors.primary,
  },
});
