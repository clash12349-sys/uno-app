import { View, Text, Pressable, StyleSheet } from 'react-native';

export default function HomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome 👋</Text>
      <Text style={styles.subtitle}>Book your spot in a few taps</Text>

      <View style={styles.hoursBox}>
        <Text style={styles.hoursTitle}>🕒 Hours of Operation</Text>
        <View style={styles.hoursRow}>
          <Text style={styles.day}>Mon – Fri</Text>
          <Text style={styles.time}>9:00 AM – 10:00 PM</Text>
        </View>
        <View style={styles.hoursRow}>
          <Text style={styles.day}>Saturday</Text>
          <Text style={styles.time}>10:00 AM – 11:00 PM</Text>
        </View>
        <View style={styles.hoursRow}>
          <Text style={styles.day}>Sunday</Text>
          <Text style={styles.time}>Closed</Text>
        </View>
      </View>

      <Pressable
        style={({ pressed }) => [styles.primaryBtn, pressed && { opacity: 0.8 }]}
        onPress={() => navigation.navigate('Reserve')}
      >
        <Text style={styles.primaryText}>Make a Reservation</Text>
      </Pressable>

      <View style={styles.row}>
        <Pressable style={styles.card} onPress={() => navigation.navigate('Map')}>
          <Text style={styles.cardIcon}>📍</Text>
          <Text style={styles.cardText}>Find Us</Text>
        </Pressable>
        <Pressable style={styles.card} onPress={() => navigation.navigate('FAQ')}>
          <Text style={styles.cardIcon}>❓</Text>
          <Text style={styles.cardText}>FAQs</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F1F5F9', padding: 24, justifyContent: 'center' },
  title: { fontSize: 32, fontWeight: '800', color: '#0F172A' },
  subtitle: { fontSize: 16, color: '#64748B', marginTop: 6, marginBottom: 24 },
  hoursBox: {
    backgroundColor: '#FEF3C7', borderWidth: 2, borderColor: '#FACC15',
    borderRadius: 14, padding: 16, marginBottom: 20,
  },
  hoursTitle: { fontSize: 17, fontWeight: '800', color: '#78350F', marginBottom: 10 },
  hoursRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 4 },
  day: { fontSize: 15, fontWeight: '600', color: '#92400E' },
  time: { fontSize: 15, color: '#92400E' },
  primaryBtn: { backgroundColor: '#2563EB', paddingVertical: 16, borderRadius: 14, alignItems: 'center' },
  primaryText: { color: '#fff', fontSize: 17, fontWeight: '700' },
  row: { flexDirection: 'row', gap: 12, marginTop: 16 },
  card: {
    flex: 1, backgroundColor: '#fff', borderRadius: 14, paddingVertical: 24, alignItems: 'center',
    shadowColor: '#000', shadowOpacity: 0.08, shadowRadius: 8, shadowOffset: { width: 0, height: 2 }, elevation: 3,
  },
  cardIcon: { fontSize: 28 },
  cardText: { marginTop: 8, fontSize: 15, fontWeight: '600', color: '#0F172A' },
});