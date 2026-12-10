
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  Alert,
} from 'react-native';

export default function LoginScreen({ onBack, onLoginSuccess }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authCode, setAuthCode] = useState('');
  const [showAuth, setShowAuth] = useState(false);

  const handleNext = () => {
    if (!showAuth) {
      if (
        !email.trim().toLowerCase().endsWith('@uno.edu') ||
        email.trim().toLowerCase() === '@uno.edu'
      ) {
        Alert.alert(
          'Invalid Email',
          'Please enter your UNO student email.'
        );
        return;
      }

      if (password.trim() === '') {
        Alert.alert(
          'Missing Password',
          'Please enter your password.'
        );
        return;
      }

      setShowAuth(true);
    } else {
      if (authCode === '42') {
        onLoginSuccess();
      } else {
        Alert.alert(
          'Invalid Code',
          'Please enter the correct authentication code (42).'
        );
      }
    }
  };

  const handlePrevious = () => {
    if (showAuth) {
      setShowAuth(false);
      setAuthCode('');
    } else {
      onBack();
    }
  };

  return (
    <View style={styles.container}>

      {showAuth ? (
        <>
          <Text style={styles.icon}>🔐</Text>

          <Text style={styles.title}>
            Authentication
          </Text>

          <Text style={styles.info}>
            Enter your two-digit authentication code.
          </Text>

          <TextInput
            style={styles.input}
            placeholder="Authentication Code"
            keyboardType="number-pad"
            value={authCode}
            onChangeText={setAuthCode}
            maxLength={2}
          />
        </>
      ) : (
        <>
          <Text style={styles.icon}>👤</Text>

          <Text style={styles.title}>
            Student Login
          </Text>

          <TextInput
            style={styles.input}
            placeholder="UNO Student Email"
            keyboardType="email-address"
            autoCapitalize="none"
            value={email}
            onChangeText={setEmail}
          />

          <TextInput
            style={styles.input}
            placeholder="Password"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
          />

          <Text style={styles.info}>
            Please use your UNO student email ending in @uno.edu.
          </Text>
        </>
      )}

      <View style={styles.buttonContainer}>
        <Pressable
          style={styles.button}
          onPress={handlePrevious}
        >
          <Text style={styles.buttonText}>
            Previous
          </Text>
        </Pressable>

        <Pressable
          style={styles.button}
          onPress={handleNext}
        >
          <Text style={styles.buttonText}>
            login
          </Text>
        </Pressable>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#89CFF0',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 25,
  },

  icon: {
    fontSize: 65,
    marginBottom: 15,
  },

  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 25,
    color: '#000',
  },

  input: {
    width: '100%',
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
    fontSize: 16,
  },

  info: {
    textAlign: 'center',
    fontSize: 14,
    marginTop: 5,
    color: '#222',
  },

  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginTop: 35,
  },

  button: {
    backgroundColor: '#000',
    paddingVertical: 14,
    paddingHorizontal: 30,
    borderRadius: 10,
  },

  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
