import { useState } from 'react';
import { ScrollView, View, Text, Pressable, StyleSheet } from 'react-native';

const faqs = [
  { q: 'How do I make a reservation?', a: 'Go to the Reserve screen, find a suitable room, scan the qr code in the room ' },
  { q: 'how long can i stay in the room?', a: 'As long as you like, however please be mindful thay other people would like to use the rooms as well' },
  { q: 'Where are you located?', a: 'Check the Map screen for our location.' },
  { q: 'Is there a booking fee?', a: 'No, reservations are completely free.' },
  { q: 'what happends if i forgot to hit end reservation?', a: 'thats ok when the timer hits 0 it will be marked available for others to use' },
  { q: 'what are the hours of operation?', a: 'Mon-Thurs 8:00am - 10:00pm, Friday 8:00am - 5:00pm, Saturday - closed, Sunday 2:30-10:00pm' },
  { q: 'Do I have to scan the qr code to reserve the room?', a: 'Yes, you need to scan the QR code to complete your reservation or else it will not be reserved.' },
];

export default function FAQScreen() {
  const [open, setOpen] = useState(null);

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: 20 }}>
      {faqs.map((item, i) => (
        <Pressable key={i} style={styles.card} onPress={() => setOpen(open === i ? null : i)}>
          <View style={styles.row}>
            <Text style={styles.q}>{item.q}</Text>
            <Text style={styles.icon}>{open === i ? '−' : '+'}</Text>
          </View>
          {open === i && <Text style={styles.a}>{item.a}</Text>}
        </Pressable>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F1F5F9' },
  card: { backgroundColor: '#89CFF0', borderRadius: 12, padding: 16, marginBottom: 12, borderWidth: 1, borderColor: '#89CFF0' },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  q: { fontSize: 16, fontWeight: '600', color: '#0F172A', flex: 1, paddingRight: 10 },
  icon: { fontSize: 22, color: '#e9eaed', fontWeight: '700' },
  a: { marginTop: 10, fontSize: 15, color: '#475569', lineHeight: 22 },
});