import React, { useState } from 'react';
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../theme/colors';

export type ResetMethod = 'email' | '2fa' | 'authenticator';

interface ResetCodeSentScreenProps {
  method: ResetMethod;
  onGoBack: () => void;
  onBackToSignIn: () => void;
}

const TARGET_LABEL: Record<ResetMethod, string> = {
  email: 'el***@gmail.com',
  '2fa': '+1 *** *** 4829',
  authenticator: 'Authenticator App',
};

export function ResetCodeSentScreen({
  method,
  onGoBack,
  onBackToSignIn,
}: ResetCodeSentScreenProps) {
  const [resentCount, setResentCount] = useState(0);

  const handleResend = () => {
    setResentCount((c) => c + 1);
    Alert.alert(
      'Code Re-Sent',
      `A fresh verification code has been sent to ${TARGET_LABEL[method]}.`
    );
  };

  return (
    <View style={styles.container}>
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

          {/* Illustration Card */}
          <View style={styles.illustrationCard}>
            <View style={styles.illustrationStage}>
              {/* Back document sheet */}
              <View style={styles.docSheet}>
                <View style={styles.docLineShort} />
                <View style={styles.docLineLong} />
                <View style={styles.docLineMedium} />
              </View>

              {/* Red X badge */}
              <View style={styles.redBadge}>
                <Ionicons name="close" size={16} color={Colors.white} />
              </View>

              {/* Dark checklist pill */}
              <View style={styles.checkPill}>
                <Ionicons name="checkmark" size={14} color={Colors.primary} />
                <View style={styles.checkLines}>
                  <View style={styles.checkLineTop} />
                  <View style={styles.checkLineBottom} />
                </View>
              </View>

              {/* Purple accent card */}
              <View style={styles.purplePanel}>
                <Ionicons
                  name="shield-checkmark"
                  size={28}
                  color={Colors.white}
                />
              </View>
            </View>
          </View>

          {/* Heading & Subtitle */}
          <View style={styles.textBlock}>
            <Text style={styles.title}>
              We&apos;ve Sent Verification{'\n'}Code to {TARGET_LABEL[method]}
            </Text>
            <Text style={styles.subtitle}>
              Didn&apos;t receive the link? Then re-send{'\n'}the password
              below!
            </Text>
          </View>

          {/* Re-Send CTA */}
          <TouchableOpacity
            style={styles.resendButton}
            onPress={handleResend}
            activeOpacity={0.85}
          >
            <Text style={styles.resendText}>
              {resentCount > 0 ? 'Re-Send Again' : 'Re-Send'}
            </Text>
            <Ionicons name="refresh" size={18} color={Colors.white} />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.backToSignIn}
            onPress={onBackToSignIn}
            activeOpacity={0.7}
          >
            <Text style={styles.backToSignInText}>Back to Sign In</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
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
  illustrationCard: {
    backgroundColor: Colors.surface,
    borderRadius: 24,
    padding: 20,
    marginBottom: 28,
    borderWidth: 1,
    borderColor: Colors.border,
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.06,
    shadowRadius: 14,
    elevation: 3,
  },
  illustrationStage: {
    height: 170,
    backgroundColor: '#F3F5F8',
    borderRadius: 18,
    position: 'relative',
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
  },
  docSheet: {
    position: 'absolute',
    top: 22,
    left: 28,
    width: 96,
    height: 84,
    backgroundColor: '#E2E8F0',
    borderRadius: 12,
    padding: 14,
    justifyContent: 'center',
    gap: 8,
  },
  docLineShort: {
    width: 34,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#CBD5E1',
  },
  docLineLong: {
    width: 64,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#CBD5E1',
  },
  docLineMedium: {
    width: 48,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#CBD5E1',
  },
  redBadge: {
    position: 'absolute',
    top: 32,
    left: 62,
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: Colors.error,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: Colors.white,
  },
  checkPill: {
    position: 'absolute',
    bottom: 28,
    left: 24,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1E293B',
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 8,
    gap: 8,
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 3,
  },
  checkLines: {
    gap: 4,
  },
  checkLineTop: {
    width: 34,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#E2E8F0',
  },
  checkLineBottom: {
    width: 22,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#94A3B8',
  },
  purplePanel: {
    position: 'absolute',
    right: 22,
    top: 24,
    bottom: 24,
    width: 112,
    borderRadius: 18,
    backgroundColor: '#5B4CE6',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#5B4CE6',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.25,
    shadowRadius: 12,
    elevation: 4,
  },
  textBlock: {
    alignItems: 'center',
    marginBottom: 28,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: Colors.textPrimary,
    textAlign: 'center',
    lineHeight: 32,
    letterSpacing: -0.3,
  },
  subtitle: {
    fontSize: 14,
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: 20,
    marginTop: 10,
  },
  resendButton: {
    height: 54,
    backgroundColor: Colors.primary,
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    shadowColor: Colors.primaryDark,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.22,
    shadowRadius: 10,
    elevation: 4,
  },
  resendText: {
    color: Colors.white,
    fontSize: 16,
    fontWeight: '700',
  },
  backToSignIn: {
    alignItems: 'center',
    marginTop: 20,
  },
  backToSignInText: {
    fontSize: 13.5,
    fontWeight: '600',
    color: Colors.primaryDark,
    textDecorationLine: 'underline',
  },
});
