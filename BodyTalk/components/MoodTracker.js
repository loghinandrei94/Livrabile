import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Animated } from 'react-native';

const MoodTracker = () => {
  const [selectedMood, setSelectedMood] = useState(null);

  const moods = [
    { label: 'Excelent', emoji: '🤩', color: '#FFD700' },
    { label: 'Bine', emoji: '😊', color: '#90EE90' },
    { label: 'Așa și așa', emoji: '😐', color: '#ADD8E6' },
    { label: 'Obosit', emoji: '😴', color: '#D3D3D3' },
    { label: 'Trist', emoji: '😢', color: '#FFB6C1' },
  ];

  return (
    <View style={styles.card}>
      <Text style={styles.question}>Cum e vibe-ul tău acum?</Text>
      
      <View style={styles.emojiRow}>
        {moods.map((mood, index) => (
          <TouchableOpacity
            key={index}
            style={[
              styles.moodItem,
              selectedMood === mood.label && { backgroundColor: mood.color + '40', borderColor: mood.color }
            ]}
            onPress={() => setSelectedMood(mood.label)}
          >
            <Text style={styles.emoji}>{mood.emoji}</Text>
            <Text style={styles.moodLabel}>{mood.label}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {selectedMood && (
        <View style={styles.responseContainer}>
          <Text style={styles.responseText}>
            Mersi că ai împărtășit! Ești: **{selectedMood}**
          </Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 20,
    margin: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  question: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 20,
    textAlign: 'center',
    color: '#2D3436',
  },
  emojiRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  moodItem: {
    alignItems: 'center',
    padding: 8,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: 'transparent',
    flex: 1,
    marginHorizontal: 2,
  },
  emoji: {
    fontSize: 26,
    marginBottom: 4,
  },
  moodLabel: {
    fontSize: 10,
    color: '#636E72',
    fontWeight: '600',
  },
  responseContainer: {
    marginTop: 20,
    paddingTop: 15,
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
  },
  responseText: {
    textAlign: 'center',
    color: '#0984E3',
    fontSize: 14,
  }
});

export default MoodTracker;