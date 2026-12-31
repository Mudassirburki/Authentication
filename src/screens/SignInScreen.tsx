import React, { useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { AuthInput } from '../components/AuthInput';
import { OslerLogo } from '../components/OslerLogo';
import { PrimaryButton } from '../components/PrimaryButton';
import { SocialButtons } from '../components/SocialButtons';
import { Colors } from '../theme/colors';

interface SignInScreenProps {
  onNavigateSignUp: () => void;
  onNavigateForgotPassword: () => void;
}

export function SignInScreen({
  onNavigateSignUp,
  onNavigateForgotPassword,
}: SignInScreenProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSignIn = () => {
    if (!email.trim() || !password.trim()) {
      Alert.alert('Missing Details', 'Please enter both email and password.');
      return;
    }
    Alert.alert('Signed In', `Welcome back, ${email.trim()}!`);
  };

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.inner}>
          <View style={styles.header}>
            <OslerLogo size={46} />
            <Text style={styles.title}>Sign In</Text>
            <Text style={styles.subtitle}>
              Let&apos;s experience the joy of telecare AI.
            </Text>
          </View>

          <View style={styles.form}>
            <AuthInput
              label="Email Address"
              value={email}
              onChangeText={setEmail}
              placeholder="Enter your email..."
              iconName="mail-outline"
              keyboardType="email-address"
            />

            <AuthInput
              label="Password"
              value={password}
              onChangeText={setPassword}
              placeholder="Enter your password..."
              iconName="lock-closed-outline"
              isPassword
            />

            <PrimaryButton
              title="Sign In"
              onPress={handleSignIn}
              style={styles.submitButton}
            />
          </View>

          <View style={styles.socialSection}>
            <SocialButtons />
          </View>

          <View style={styles.footer}>
            <View style={styles.footerRow}>
              <Text style={styles.footerText}>Don&apos;t have an account? </Text>
              <TouchableOpacity onPress={onNavigateSignUp} activeOpacity={0.7}>
                <Text style={styles.footerLink}>Sign Up.</Text>
              </TouchableOpacity>
            </View>

            <TouchableOpacity
              onPress={onNavigateForgotPassword}
              activeOpacity={0.7}
              style={styles.forgotLinkWrapper}
            >
              <Text style={styles.footerLink}>Forgot your password?</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: 24,
    paddingVertical: 32,
  },
  inner: {
    width: '100%',
    maxWidth: 420,
    alignSelf: 'center',
  },
  header: {
    alignItems: 'center',
    marginBottom: 30,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginTop: 20,
    letterSpacing: -0.4,
  },
  subtitle: {
    fontSize: 14.5,
    color: Colors.textSecondary,
    marginTop: 8,
    textAlign: 'center',
  },
  form: {
    width: '100%',
  },
  submitButton: {
    marginTop: 8,
  },
  socialSection: {
    marginTop: 26,
    marginBottom: 26,
  },
  footer: {
    alignItems: 'center',
  },
  footerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  footerText: {
    fontSize: 13.5,
    color: Colors.textSecondary,
  },
  footerLink: {
    fontSize: 13.5,
    fontWeight: '600',
    color: Colors.primaryDark,
    textDecorationLine: 'underline',
  },
  forgotLinkWrapper: {
    marginTop: 12,
  },
});
