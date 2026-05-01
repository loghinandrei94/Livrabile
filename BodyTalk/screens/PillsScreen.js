import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, FlatList, StyleSheet } from 'react-native';

export default function PillsScreen() {
  const [med, setMed] = useState('');
  const [ora, setOra] = useState('');
  const [lista, setLista] = useState([]);

  const adauga = () => {
    if (med && ora) {
      setLista([...lista, { id: Date.now().toString(), name: med, time: ora }]);
      setMed(''); setOra('');
    }
  };

  return (
    <View style={styles.container}>
      <TextInput style={styles.input} placeholder="Nume medicament" placeholderTextColor="#888" value={med} onChangeText={setMed} />
      <TextInput style={styles.input} placeholder="Ora (ex: 08:30)" placeholderTextColor="#888" value={ora} onChangeText={setOra} />
      <TouchableOpacity style={styles.button} onPress={adauga}>
        <Text style={styles.buttonText}>Adaugă în program</Text>
      </TouchableOpacity>
      <FlatList 
        data={lista}
        renderItem={({ item }) => (
          <View style={styles.item}><Text style={styles.txt}>{item.name} - {item.time}</Text></View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#121212', padding: 20 },
  input: { backgroundColor: '#1E1E1E', color: '#fff', padding: 12, borderRadius: 8, marginBottom: 10 },
  button: { backgroundColor: '#4CAF50', padding: 15, borderRadius: 8, alignItems: 'center', marginBottom: 20 },
  buttonText: { color: '#fff', fontWeight: 'bold' },
  item: { backgroundColor: '#1E1E1E', padding: 15, borderRadius: 8, marginBottom: 10, borderLeftWidth: 4, borderLeftColor: '#4CAF50' },
  txt: { color: '#fff', fontSize: 16 }
});