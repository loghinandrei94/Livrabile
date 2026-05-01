import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { useEffect, useState } from 'react';
import { FlatList, StyleSheet, Text, TextInput, TouchableOpacity, View, Alert, Platform } from 'react-native';

export default function PillsScreen() {
  const [pillName, setPillName] = useState('');
  const [pillTime, setPillTime] = useState('');
  const [pillsList, setPillsList] = useState([]);

  useEffect(() => {
    const loadData = async () => {
      const saved = await AsyncStorage.getItem('bodytalk_pills');
      if (saved) setPillsList(JSON.parse(saved));
    };
    loadData();
  }, []);

  const saveToStorage = async (list) => {
    await AsyncStorage.setItem('bodytalk_pills', JSON.stringify(list));
  };

  const addPill = () => {
    if (!pillName || !pillTime) {
      Alert.alert("Eroare", "Completează toate câmpurile.");
      return;
    }
    const newList = [...pillsList, { id: Date.now().toString(), name: pillName, time: pillTime, taken: false }];
    setPillsList(newList);
    saveToStorage(newList);
    setPillName(''); setPillTime('');
  };

  const togglePill = (id) => {
    const newList = pillsList.map(p => p.id === id ? { ...p, taken: !p.taken } : p);
    setPillsList(newList);
    saveToStorage(newList);
  };

  const deletePill = (id) => {
    const newList = pillsList.filter(p => p.id !== id);
    setPillsList(newList);
    saveToStorage(newList);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>💊 BodyTalk</Text>
      
      <View style={styles.inputCard}>
        <TextInput 
          style={styles.input} 
          placeholder="Nume medicament" 
          placeholderTextColor="#666"
          value={pillName}
          onChangeText={setPillName}
        />
        <TextInput 
          style={styles.input} 
          placeholder="Ora (ex: 08:00)" 
          placeholderTextColor="#666"
          value={pillTime}
          onChangeText={setPillTime}
        />
        <TouchableOpacity style={styles.addButton} onPress={addPill}>
          <Text style={styles.buttonText}>Adaugă</Text>
        </TouchableOpacity>
      </View>

      <FlatList 
        data={pillsList}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={[styles.pillItem, item.taken && styles.pillItemTaken]}>
            <TouchableOpacity style={styles.row} onPress={() => togglePill(item.id)}>
              <View style={[styles.checkbox, item.taken && styles.checkboxChecked]}>
                {item.taken && <Text style={{color: '#fff'}}>✓</Text>}
              </View>
              <View>
                <Text style={[styles.pillText, item.taken && styles.textDone]}>{item.name}</Text>
                <Text style={styles.timeText}>🕒 {item.time}</Text>
              </View>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => deletePill(item.id)}>
              <Text style={{ color: '#ff4444', fontSize: 18, marginLeft: 10 }}>✕</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#121212', padding: 20, paddingTop: 60 },
  header: { fontSize: 32, fontWeight: 'bold', marginBottom: 20, color: '#FFFFFF', textAlign: 'center' },
  inputCard: { backgroundColor: '#1E1E1E', padding: 20, borderRadius: 15, marginBottom: 20, borderWidth: 1, borderColor: '#333' },
  input: { borderBottomWidth: 1, borderBottomColor: '#333', marginBottom: 15, padding: 10, fontSize: 16, color: '#FFF' },
  addButton: { backgroundColor: '#4CAF50', padding: 15, borderRadius: 10, alignItems: 'center' },
  buttonText: { color: '#fff', fontWeight: 'bold' },
  pillItem: { backgroundColor: '#1E1E1E', padding: 15, borderRadius: 12, marginBottom: 10, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  pillItemTaken: { opacity: 0.4 },
  row: { flexDirection: 'row', alignItems: 'center', flex: 1 },
  checkbox: { width: 24, height: 24, borderRadius: 6, borderWidth: 2, borderColor: '#4CAF50', marginRight: 15, alignItems: 'center', justifyContent: 'center' },
  checkboxChecked: { backgroundColor: '#4CAF50' },
  pillText: { fontSize: 18, fontWeight: 'bold', color: '#FFF' },
  textDone: { textDecorationLine: 'line-through', color: '#888' },
  timeText: { color: '#AAA', marginTop: 4 }
});