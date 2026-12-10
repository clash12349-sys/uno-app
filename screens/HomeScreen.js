
import React from 'react';
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  ScrollView,
} from 'react-native';

export default function HomeScreen({
  onViewMap,
  onReserve,
  onFAQ,
}) {
  return (
    <ScrollView
      contentContainerStyle={styles.container}
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.icon}>📚</Text>

      <Text style={styles.title}>
        UNO LSU Study Rooms
      </Text>

      <Text style={styles.subtitle}>
        Earl K. Long Library
      </Text>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>
          What would you like to do?
        </Text>

        <Pressable
          style={styles.button}
          onPress={onReserve}
        >
          <Text style={styles.buttonText}>
            Reserve a Room
          </Text>
        </Pressable>

        <Pressable
          style={styles.button}
          onPress={onViewMap}
        >
          <Text style={styles.buttonText}>
            View Floor Map
          </Text>
        </Pressable>

        <Pressable
          style={styles.button}
          onPress={onFAQ}
        >
          <Text style={styles.buttonText}>
            Frequently Asked Questions
          </Text>
        </Pressable>
      </View>

      <Text style={styles.footer}>
        University of New Orleans (LSU Edition)
      </Text>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#89CFF0',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 25,
    paddingTop: 55,
    paddingBottom: 30,
  },

  icon: {
    fontSize: 65,
    marginBottom: 10,
  },

  title: {
    fontSize: 29,
    fontWeight: 'bold',
    color: '#000',
    textAlign: 'center',
  },

  subtitle: {
    fontSize: 18,
    marginTop: 8,
    color: '#222',
  },

  section: {
    width: '100%',
    marginTop: 30,
  },

  sectionTitle: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 10,
    textAlign: 'center',
  },

  button: {
    backgroundColor: '#000',
    width: '100%',
    padding: 17,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    marginTop: 15,
  },

  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },

  footer: {
    fontSize: 13,
    color: '#333',
    marginTop: 25,
  },
});
