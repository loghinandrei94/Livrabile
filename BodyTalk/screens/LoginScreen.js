import React from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';

export default function LoginScreen({ onLogin }) {
  return (
    <View style={styles.container}>
      <Text style={styles.logo}>Sănătate Inclusivă</Text>
      <Text style={styles.subtitle}>Bine ai venit!</Text>
      <TextInput style={styles.input} placeholder="Utilizator" placeholderTextColor="#888" />
      <TextInput style={styles.input} placeholder="Parolă" placeholderTextColor="#888" secureTextEntry />
      <TouchableOpacity style={styles.button} onPress={onLogin}>
        <Text style={styles.buttonText}>Logare</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#121212', justifyContent: 'center', padding: 30 },
  logo: { fontSize: 32, color: '#4CAF50', fontWeight: 'bold', textAlign: 'center' },
  subtitle: { color: '#fff', textAlign: 'center', marginBottom: 40, fontSize: 16 },
  input: { backgroundColor: '#1E1E1E', color: '#fff', padding: 15, borderRadius: 10, marginBottom: 15 },
  button: { backgroundColor: '#4CAF50', padding: 15, borderRadius: 10, alignItems: 'center' },
  buttonText: { color: '#fff', fontWeight: 'bold', fontSize: 18 }
});