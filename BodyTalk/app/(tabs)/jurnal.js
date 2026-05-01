import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, FlatList, KeyboardAvoidingView, Platform } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function JurnalScreen() {
  const [note, setNote] = useState('');
  const [notesList, setNotesList] = useState([]);

  useEffect(() => {
    const loadNotes = async () => {
      const savedNotes = await AsyncStorage.getItem('bodytalk_notes');
      if (savedNotes) setNotesList(JSON.parse(savedNotes));
    };
    loadNotes();
  }, []);

  const addNote = async () => {
    if (note.trim().length === 0) return;
    const newNote = {
      id: Date.now().toString(),
      text: note,
      date: new Date().toLocaleDateString('ro-RO') + ' ' + new Date().toLocaleTimeString('ro-RO', { hour: '2-digit', minute: '2-digit' }),
    };
    const updatedList = [newNote, ...notesList];
    setNotesList(updatedList);
    await AsyncStorage.setItem('bodytalk_notes', JSON.stringify(updatedList));
    setNote('');
  };

  const deleteNote = async (id) => {
    const updatedList = notesList.filter(item => item.id !== id);
    setNotesList(updatedList);
    await AsyncStorage.setItem('bodytalk_notes', JSON.stringify(updatedList));
  };

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.container}>
      <Text style={styles.header}>📝 Jurnal Medical</Text>
      
      <View style={styles.inputSection}>
        <TextInput
          style={styles.input}
          placeholder="Scrie cum te simți azi..."
          placeholderTextColor="#666"
          multiline
          value={note}
          onChangeText={setNote}
        />
        <TouchableOpacity style={styles.saveButton} onPress={addNote}>
          <Text style={styles.saveButtonText}>Salvează</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={notesList}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.noteCard}>
            <View style={styles.noteHeader}>
              <Text style={styles.noteDate}>{item.date}</Text>
              <TouchableOpacity onPress={() => deleteNote(item.id)}>
                <Text style={styles.deleteText}>Șterge</Text>
              </TouchableOpacity>
            </View>
            <Text style={styles.noteText}>{item.text}</Text>
          </View>
        )}
      />
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#121212', padding: 20, paddingTop: 60 },
  header: { fontSize: 28, fontWeight: 'bold', marginBottom: 20, color: '#FFF' },
  inputSection: { backgroundColor: '#1E1E1E', padding: 15, borderRadius: 15, marginBottom: 20, borderWidth: 1, borderColor: '#333' },
  input: { fontSize: 16, color: '#FFF', minHeight: 60, textAlignVertical: 'top' },
  saveButton: { backgroundColor: '#6C5CE7', padding: 12, borderRadius: 10, alignItems: 'center', marginTop: 10 },
  saveButtonText: { color: '#fff', fontWeight: 'bold' },
  noteCard: { backgroundColor: '#1E1E1E', padding: 15, borderRadius: 12, marginBottom: 10, borderLeftWidth: 5, borderLeftColor: '#6C5CE7' },
  noteHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 5 },
  noteDate: { fontSize: 12, color: '#888' },
  noteText: { fontSize: 16, color: '#EEE', lineHeight: 22 },
  deleteText: { color: '#FF7675', fontSize: 12 }
});