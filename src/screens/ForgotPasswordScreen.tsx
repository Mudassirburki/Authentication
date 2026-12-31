import React, { useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { PrimaryButton } from '../components/PrimaryButton';
import { ResetMethodCard } from '../components/ResetMethodCard';
import { Colors } from '../theme/colors';
import { ResetMethod } from './ResetCodeSentScreen';

interface ForgotPasswordScreenProps {
  onGoBack: () => void;
  onResetSuccess: (method: ResetMethod) => void;
}

const RESET_METHODS: {
  id: ResetMethod;
  title: string;
  subtitle: string;
  iconName: keyof typeof Ionicons.glyphMap;
}[] = [
  {
    id: 'email',
    title: 'Email Address',
    subtitle: 'Send via email address securely.',
    iconName: 'mail',
  },
  {
    id: '2fa',
    title: '2 Factor Authentication',
    subtitle: 'Send via 2FA securely.',
    iconName: 'phone-portrait',
  },
  {
    id: 'authenticator',
    title: 'Google Authenticator',
    subtitle: 'Send via authenticator securely.',
    iconName: 'lock-closed',
  },
];

export function ForgotPasswordScreen({
  onGoBack,
  onResetSuccess,
}: ForgotPasswordScreenProps) {
  const [selectedMethod, setSelectedMethod] = useState<ResetMethod>('2fa');

  const handleReset = () => {
    onResetSuccess(selectedMethod);
  };

  return (
    <View style={styles.container}>
      {/* Subtle decorative watermark matching reference */}
      <View style={styles.watermark} pointerEvents="none">
        <Ionicons
          name="lock-closed"
          size={150}
          color="rgba(148, 163, 184, 0.14)"
        />
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.inner}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={onGoBack}
            activeOpacity={0.75}
            accessibilityLabel="Go back"
          >
            <Ionicons
              name="chevron-back"
              size={20}
              color={Colors.textPrimary}
            />
          </TouchableOpacity>

          <Text style={styles.title}>Forgot Password</Text>
          <Text style={styles.subtitle}>
            Select which methods you&apos;d like to reset.
          </Text>

          <View style={styles.cardList}>
            {RESET_METHODS.map((method) => (
              <ResetMethodCard
                key={method.id}
                title={method.title}
                subtitle={method.subtitle}
                iconName={method.iconName}
                selected={selectedMethod === method.id}
                onPress={() => setSelectedMethod(method.id)}
              />
            ))}
          </View>

          <PrimaryButton
            title="Reset Password"
            onPress={handleReset}
            style={styles.submitButton}
          />
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    position: 'relative',
  },
  watermark: {
    position: 'absolute',
    bottom: -18,
    left: 16,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingTop: 20,
    paddingBottom: 32,
  },
  inner: {
    width: '100%',
    maxWidth: 420,
    alignSelf: 'center',
  },
  backButton: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: '#EBEEF2',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: Colors.textPrimary,
    letterSpacing: -0.4,
  },
  subtitle: {
    fontSize: 14.5,
    color: Colors.textSecondary,
    marginTop: 8,
    marginBottom: 28,
  },
  cardList: {
    width: '100%',
  },
  submitButton: {
    marginTop: 10,
  },
});
