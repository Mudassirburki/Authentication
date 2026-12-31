import React, { useState } from 'react';
import { Platform, SafeAreaView, StatusBar as RNStatusBar, StyleSheet } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { ForgotPasswordScreen } from './src/screens/ForgotPasswordScreen';
import {
  ResetCodeSentScreen,
  ResetMethod,
} from './src/screens/ResetCodeSentScreen';
import { SignInScreen } from './src/screens/SignInScreen';
import { SignUpScreen } from './src/screens/SignUpScreen';
import { Colors } from './src/theme/colors';

type AuthScreen = 'signIn' | 'signUp' | 'forgotPassword' | 'resetCodeSent';

export default function App() {
  const [activeScreen, setActiveScreen] = useState<AuthScreen>('signIn');
  const [resetMethod, setResetMethod] = useState<ResetMethod>('2fa');

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="dark" />
      {activeScreen === 'signIn' && (
        <SignInScreen
          onNavigateSignUp={() => setActiveScreen('signUp')}
          onNavigateForgotPassword={() => setActiveScreen('forgotPassword')}
        />
      )}
      {activeScreen === 'signUp' && (
        <SignUpScreen onNavigateSignIn={() => setActiveScreen('signIn')} />
      )}
      {activeScreen === 'forgotPassword' && (
        <ForgotPasswordScreen
          onGoBack={() => setActiveScreen('signIn')}
          onResetSuccess={(method) => {
            setResetMethod(method);
            setActiveScreen('resetCodeSent');
          }}
        />
      )}
      {activeScreen === 'resetCodeSent' && (
        <ResetCodeSentScreen
          method={resetMethod}
          onGoBack={() => setActiveScreen('forgotPassword')}
          onBackToSignIn={() => setActiveScreen('signIn')}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.background,
    paddingTop: Platform.OS === 'android' ? RNStatusBar.currentHeight ?? 0 : 0,
  },
});
