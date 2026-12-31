import React from 'react';
import { Alert, StyleSheet, TouchableOpacity, View } from 'react-native';
import { FontAwesome, Ionicons } from '@expo/vector-icons';
import { Colors } from '../theme/colors';

export function SocialButtons() {
  const handleSocialPress = (provider: string) => {
    Alert.alert(`${provider} Login`, `Continuing with ${provider}...`);
  };

  return (
    <View style={styles.row}>
      <TouchableOpacity
        style={styles.card}
        activeOpacity={0.75}
        onPress={() => handleSocialPress('Facebook')}
        accessibilityLabel="Sign in with Facebook"
      >
        <FontAwesome name="facebook" size={20} color={Colors.textPrimary} />
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.card}
        activeOpacity={0.75}
        onPress={() => handleSocialPress('Google')}
        accessibilityLabel="Sign in with Google"
      >
        <FontAwesome name="google" size={20} color={Colors.textPrimary} />
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.card}
        activeOpacity={0.75}
        onPress={() => handleSocialPress('Instagram')}
        accessibilityLabel="Sign in with Instagram"
      >
        <Ionicons name="logo-instagram" size={21} color={Colors.textPrimary} />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 14,
  },
  card: {
    width: 56,
    height: 56,
    borderRadius: 16,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 1,
  },
});
