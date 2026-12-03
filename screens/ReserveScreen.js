import { useState, useEffect, useRef } from 'react';
import { View, Text, Pressable, StyleSheet, Alert, ScrollView } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';

const DURATIONS = [30, 60, 90]; // minutes

// QR code ka text bilkul "id" jaisa hona chahiye (jaise "Room 101")
const INITIAL_ROOMS = [
  { id: 'Room 101', floor: 'Ground Floor', capacity: 4, available: true },
  { id: 'Room 102', floor: 'Ground Floor', capacity: 6, available: false },
  { id: 'Room 201', floor: '1st Floor', capacity: 2, available: true },
  { id: 'Room 202', floor: '1st Floor', capacity: 8, available: false },
  { id: 'Library Pod A', floor: 'Library', capacity: 1, available: true },
];

export default function ReserveScreen() {
  const [permission, requestPermission] = useCameraPermissions();
  const [rooms, setRooms] = useState(INITIAL_ROOMS);
  const [scanning, setScanning] = useState(false);
  const [room, setRoom] = useState(null);
  const [duration, setDuration] = useState(60);
  const [endTime, setEndTime] = useState(null);
  const [timeLeft, setTimeLeft] = useState(0);
  const scannedRef = useRef(false);

  // Countdown timer
  useEffect(() => {
    if (!endTime) return;
    const tick = () => {
      const left = Math.max(0, Math.round((endTime - Date.now()) / 1000));
      setTimeLeft(left);
      if (left === 0) {
        Alert.alert('Time is up ⏰', `Your reservation for ${room.id} has ended.`);
        resetAll();
      }
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [endTime]);

  function setRoomAvailability(roomId, available) {
    setRooms((prev) => prev.map((r) => (r.id === roomId ? { ...r, available } : r)));
  }

  function resetAll() {
    if (room && endTime) setRoomAvailability(room.id, true); // room wapas free
    setRoom(null);
    setEndTime(null);
    setTimeLeft(0);
  }

  async function startScan() {
    if (!permission?.granted) {
      const res = await requestPermission();
      if (!res.granted) {
        Alert.alert('Camera needed', 'Please allow camera access to scan room QR codes.');
        return;
      }
    }
    scannedRef.current = false;
    setScanning(true);
  }

  function handleScan({ data }) {
    if (scannedRef.current) return;
    scannedRef.current = true;
    setScanning(false);

    const found = rooms.find((r) => r.id === data.trim());
    if (!found) {
      Alert.alert('Invalid QR', 'This QR code does not belong to any room.');
      return;
    }
    if (!found.available) {
      Alert.alert('Room occupied', `${found.id} is already reserved. Please pick another room.`);
      return;
    }
    setRoom(found);
  }

  function confirmReservation() {
    setRoomAvailability(room.id, false);
    setEndTime(Date.now() + duration * 60 * 1000);
  }

  function endEarly() {
    Alert.alert('End reservation?', `Free up ${room.id} now?`, [
      { text: 'Cancel', style: 'cancel' },
      { text: 'End', style: 'destructive', onPress: resetAll },
    ]);
  }

  function onRoomPress(r) {
    if (r.available) {
      Alert.alert(r.id, 'This room is free. Go to the room and scan its QR code to reserve it.');
    } else {
      Alert.alert(r.id, 'This room is currently occupied.');
    }
  }

  const mins = String(Math.floor(timeLeft / 60)).padStart(2, '0');
  const secs = String(timeLeft % 60).padStart(2, '0');
  const freeCount = rooms.filter((r) => r.available).length;

  // 1) Camera scanning
  if (scanning) {
    return (
      <View style={{ flex: 1 }}>
        <CameraView
          style={StyleSheet.absoluteFill}
          barcodeScannerSettings={{ barcodeTypes: ['qr'] }}
          onBarcodeScanned={handleScan}
        />
        <View style={styles.overlay}>
          <Text style={styles.overlayText}>Point at the room's QR code</Text>
          <View style={styles.frame} />
          <Pressable style={styles.cancelBtn} onPress={() => setScanning(false)}>
            <Text style={styles.cancelText}>Cancel</Text>
          </Pressable>
        </View>
      </View>
    );
  }

  // 2) Active reservation with timer
  if (endTime) {
    return (
      <View style={styles.container}>
        <View style={styles.activeCard}>
          <Text style={styles.activeLabel}>You're in</Text>
          <Text style={[styles.roomName, { color: '#fff' }]}>{room.id}</Text>
          <Text style={styles.timer}>{mins}:{secs}</Text>
          <Text style={styles.timerLabel}>time remaining</Text>
        </View>
        <Pressable style={styles.endBtn} onPress={endEarly}>
          <Text style={styles.endText}>End Reservation</Text>
        </Pressable>
      </View>
    );
  }

  // 3) Room scanned, duration choose karo
  if (room) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Room found ✅</Text>
        <View style={styles.roomCardBig}>
          <Text style={styles.roomName}>{room.id}</Text>
          <Text style={styles.meta}>{room.floor} · Seats {room.capacity}</Text>
        </View>

        <Text style={styles.label}>How long do you need it?</Text>
        <View style={styles.chips}>
          {DURATIONS.map((d) => (
            <Pressable
              key={d}
              style={[styles.chip, duration === d && styles.chipActive]}
              onPress={() => setDuration(d)}
            >
              <Text style={[styles.chipText, duration === d && styles.chipTextActive]}>{d} min</Text>
            </Pressable>
          ))}
        </View>

        <Pressable style={styles.primaryBtn} onPress={confirmReservation}>
          <Text style={styles.primaryText}>Confirm Reservation</Text>
        </Pressable>
        <Pressable style={styles.linkBtn} onPress={() => setRoom(null)}>
          <Text style={styles.linkText}>Back to rooms</Text>
        </Pressable>
      </View>
    );
  }

  // 4) Default: room listings + scan button
  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 32 }}>
      <Text style={styles.title}>Study Rooms</Text>
      <Text style={styles.subtitle}>{freeCount} of {rooms.length} rooms available</Text>

      <Pressable style={styles.primaryBtn} onPress={startScan}>
        <Text style={styles.primaryText}>📷  Scan Room QR</Text>
      </Pressable>

      <Text style={[styles.label, { marginTop: 24 }]}>All Rooms</Text>
      {rooms.map((r) => (
        <Pressable key={r.id} style={styles.roomRow} onPress={() => onRoomPress(r)}>
          <View style={{ flex: 1 }}>
            <Text style={styles.rowName}>{r.id}</Text>
            <Text style={styles.meta}>{r.floor} · Seats {r.capacity}</Text>
          </View>
          <View style={[styles.badge, r.available ? styles.badgeFree : styles.badgeBusy]}>
            <Text style={[styles.badgeText, { color: r.available ? '#15803D' : '#B91C1C' }]}>
              {r.available ? 'Available' : 'Occupied'}
            </Text>
          </View>
        </Pressable>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F1F5F9', padding: 24 },
  title: { fontSize: 24, fontWeight: '800', color: '#0F172A', marginBottom: 4 },
  subtitle: { fontSize: 15, color: '#64748B', marginBottom: 8 },
  label: { fontSize: 15, fontWeight: '600', color: '#475569', marginBottom: 10, marginTop: 8 },
  meta: { fontSize: 13, color: '#64748B', marginTop: 4 },

  primaryBtn: { backgroundColor: '#2563EB', padding: 16, borderRadius: 14, alignItems: 'center', marginTop: 16 },
  primaryText: { color: '#fff', fontSize: 16, fontWeight: '700' },
  linkBtn: { alignItems: 'center', marginTop: 14 },
  linkText: { color: '#2563EB', fontSize: 15, fontWeight: '600' },

  roomRow: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', borderRadius: 14,
    padding: 16, marginBottom: 10, borderWidth: 1, borderColor: '#E2E8F0',
  },
  rowName: { fontSize: 17, fontWeight: '700', color: '#0F172A' },
  badge: { paddingVertical: 6, paddingHorizontal: 12, borderRadius: 20 },
  badgeFree: { backgroundColor: '#DCFCE7' },
  badgeBusy: { backgroundColor: '#FEE2E2' },
  badgeText: { fontSize: 13, fontWeight: '700' },

  roomCardBig: { backgroundColor: '#fff', borderRadius: 14, padding: 20, alignItems: 'center', marginVertical: 12, borderWidth: 1, borderColor: '#E2E8F0' },
  roomName: { fontSize: 26, fontWeight: '800', color: '#0F172A' },

  chips: { flexDirection: 'row', gap: 10 },
  chip: { flex: 1, paddingVertical: 12, borderRadius: 12, borderWidth: 2, borderColor: '#CBD5E1', alignItems: 'center', backgroundColor: '#fff' },
  chipActive: { borderColor: '#2563EB', backgroundColor: '#DBEAFE' },
  chipText: { fontSize: 15, fontWeight: '600', color: '#475569' },
  chipTextActive: { color: '#2563EB' },

  activeCard: { backgroundColor: '#2563EB', borderRadius: 20, padding: 28, alignItems: 'center', marginTop: 40 },
  activeLabel: { color: '#BFDBFE', fontSize: 15, fontWeight: '600' },
  timer: { color: '#fff', fontSize: 64, fontWeight: '800', marginTop: 16, fontVariant: ['tabular-nums'] },
  timerLabel: { color: '#BFDBFE', fontSize: 14 },
  endBtn: { borderWidth: 2, borderColor: '#DC2626', padding: 16, borderRadius: 14, alignItems: 'center', marginTop: 24 },
  endText: { color: '#DC2626', fontSize: 16, fontWeight: '700' },

  overlay: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  overlayText: { color: '#fff', fontSize: 16, fontWeight: '600', marginBottom: 20, backgroundColor: 'rgba(0,0,0,0.5)', padding: 8, borderRadius: 8 },
  frame: { width: 240, height: 240, borderWidth: 3, borderColor: '#fff', borderRadius: 20 },
  cancelBtn: { marginTop: 40, backgroundColor: 'rgba(0,0,0,0.6)', paddingVertical: 12, paddingHorizontal: 28, borderRadius: 24 },
  cancelText: { color: '#fff', fontSize: 16, fontWeight: '600' },
});