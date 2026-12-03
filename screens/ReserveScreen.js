import { useState } from 'react';
import { View, Text, TextInput, Pressable, StyleSheet, Alert } from 'react-native';

export default function ReserveScreen() {
  const [name, setName] = useState('');
  const [date, setDate] = useState('');
  const [guests, setGuests] = useState('');

  const handleReserve = () => {
    if (!name || !date || !guests) {
      Alert.alert('Missing info', 'Please fill all fields');
      return;
    }
    Alert.alert('Reserved!', `${name}, your booking for ${guests} on ${date} is confirmed.`);
    setName(''); setDate(''); setGuests('');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Make a Reservation</Text>

      <Text style={styles.label}>Name</Text>
      <TextInput style={styles.input} placeholder="Your name" value={name} onChangeText={setName} />

      <Text style={styles.label}>Date</Text>
      <TextInput style={styles.input} placeholder="e.g. 25/12/2026" value={date} onChangeText={setDate} />

      <Text style={styles.label}>Guests</Text>
      <TextInput style={styles.input} placeholder="e.g. 4" keyboardType="numeric" value={guests} onChangeText={setGuests} />

      <Pressable style={styles.btn} onPress={handleReserve}>
        <Text style={styles.btnText}>Confirm Reservation</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F1F5F9', padding: 24 },
  title: { fontSize: 24, fontWeight: '800', color: '#0F172A', marginBottom: 20 },
  label: { fontSize: 14, fontWeight: '600', color: '#475569', marginBottom: 6 },
  input: { backgroundColor: '#fff', borderRadius: 12, padding: 14, fontSize: 16, marginBottom: 16, borderWidth: 1, borderColor: '#E2E8F0' },
  btn: { backgroundColor: '#2563EB', padding: 16, borderRadius: 14, alignItems: 'center', marginTop: 8 },
  btnText: { color: '#fff', fontSize: 16, fontWeight: '700' },
});