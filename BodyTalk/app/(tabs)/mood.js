import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';

export default function MoodScreen() {
  const [selectedMood, setSelectedMood] = useState(null);

  const moods = [
    { emoji: '😊', label: 'Fericit', color: '#4CAF50', note: 'Mă bucur! Ține-o tot așa!' },
    { emoji: '😐', label: 'Ok', color: '#FFC107', note: 'E o zi normală. Ești pe drumul cel bun.' },
    { emoji: '😔', label: 'Trist', color: '#2196F3', note: 'Nu uita că după ploaie răsare soarele.' },
    { emoji: '😠', label: 'Iritat', color: '#F44336', note: 'Inspiră adânc. Totul se va rezolva.' },
    { emoji: '😴', label: 'Obosit', color: '#9C27B0', note: 'Ai nevoie de puțină odihnă, meriți!' },
  ];

  const handleMoodSelect = (mood) => {
    setSelectedMood(mood);
    Alert.alert(`Stare: ${mood.label}`, mood.note);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Cum te simți astăzi?</Text>
      
      <View style={styles.grid}>
        {moods.map((item, index) => (
          <TouchableOpacity 
            key={index} 
            style={[
              styles.moodButton, 
              selectedMood?.label === item.label && { borderColor: item.color, borderWidth: 3 }
            ]} 
            onPress={() => handleMoodSelect(item)}
          >
            <Text style={styles.emoji}>{item.emoji}</Text>
            <Text style={styles.moodLabel}>{item.label}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {selectedMood && (
        <View style={[styles.messageCard, { borderLeftColor: selectedMood.color }]}>
          <Text style={styles.messageText}>{selectedMood.note}</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#121212', padding: 20, alignItems: 'center' },
  title: { fontSize: 24, color: '#4CAF50', fontWeight: 'bold', marginBottom: 30, marginTop: 20 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 15 },
  moodButton: { 
    backgroundColor: '#1E1E1E', 
    width: 100, 
    height: 100, 
    borderRadius: 20, 
    justifyContent: 'center', 
    alignItems: 'center',
    elevation: 5
  },
  emoji: { fontSize: 40 },
  moodLabel: { color: '#fff', marginTop: 5, fontSize: 14 },
  messageCard: { 
    marginTop: 40, 
    backgroundColor: '#1E1E1E', 
    padding: 20, 
    borderRadius: 15, 
    width: '100%', 
    borderLeftWidth: 5 
  },
  messageText: { color: '#fff', fontSize: 18, fontStyle: 'italic', textAlign: 'center' }
});