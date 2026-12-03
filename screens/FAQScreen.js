import { useState } from 'react';
import { ScrollView, View, Text, Pressable, StyleSheet } from 'react-native';

const faqs = [
  { q: 'How do I make a reservation?', a: 'Go to the Reserve screen, fill in your details and tap Confirm.' },
  { q: 'Can I cancel my booking?', a: 'Yes, you can cancel up to 24 hours before your reservation.' },
  { q: 'Where are you located?', a: 'Check the Map screen for our exact location.' },
  { q: 'Is there a booking fee?', a: 'No, reservations are completely free.' },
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
  card: { backgroundColor: '#fff', borderRadius: 12, padding: 16, marginBottom: 12, borderWidth: 1, borderColor: '#E2E8F0' },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  q: { fontSize: 16, fontWeight: '600', color: '#0F172A', flex: 1, paddingRight: 10 },
  icon: { fontSize: 22, color: '#2563EB', fontWeight: '700' },
  a: { marginTop: 10, fontSize: 15, color: '#475569', lineHeight: 22 },
});