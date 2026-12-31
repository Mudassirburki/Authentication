import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../theme/colors';

interface ResetMethodCardProps {
  title: string;
  subtitle: string;
  iconName: keyof typeof Ionicons.glyphMap;
  selected: boolean;
  onPress: () => void;
}

export function ResetMethodCard({
  title,
  subtitle,
  iconName,
  selected,
  onPress,
}: ResetMethodCardProps) {
  return (
    <TouchableOpacity
      style={[styles.card, selected ? styles.selectedCard : styles.defaultCard]}
      onPress={onPress}
      activeOpacity={0.85}
    >
      <View
        style={[
          styles.iconBadge,
          selected ? styles.selectedBadge : styles.defaultBadge,
        ]}
      >
        <Ionicons
          name={iconName}
          size={21}
          color={selected ? Colors.primaryDark : Colors.textSecondary}
        />
      </View>

      <View style={styles.textColumn}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.subtitle}>{subtitle}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderRadius: 20,
    padding: 16,
    marginBottom: 14,
  },
  defaultCard: {
    borderWidth: 1,
    borderColor: Colors.border,
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 1,
  },
  selectedCard: {
    borderWidth: 1.5,
    borderColor: Colors.primary,
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.22,
    shadowRadius: 10,
    elevation: 3,
  },
  iconBadge: {
    width: 48,
    height: 48,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  defaultBadge: {
    backgroundColor: Colors.iconTileBg,
  },
  selectedBadge: {
    backgroundColor: Colors.primarySoft,
  },
  textColumn: {
    flex: 1,
  },
  title: {
    fontSize: 15.5,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginBottom: 3,
  },
  subtitle: {
    fontSize: 13,
    color: Colors.textSecondary,
  },
});
