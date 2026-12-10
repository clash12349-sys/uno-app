
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  ScrollView,
  TextInput,
  Alert,
} from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';

export default function ReserveScreen({ onPrevious }) {
  const [screen, setScreen] = useState('Rooms');
  const [selectedRoom, setSelectedRoom] = useState(null);

  const [rooms, setRooms] = useState([
    { number: 41, status: 'Available' },
    { number: 42, status: 'Available' },
    { number: 43, status: 'Available' },
    { number: 44, status: 'Available' },
    { number: 45, status: 'Available' },
    { number: 46, status: 'Available' },
  ]);

  const [permission, requestPermission] = useCameraPermissions();
  const [scanned, setScanned] = useState(false);

  const [selectedTime, setSelectedTime] = useState(60);
  const [customMinutes, setCustomMinutes] = useState('');

  const [holdSeconds, setHoldSeconds] = useState(0);
  const [remainingSeconds, setRemainingSeconds] = useState(0);

  const [reservationMinutes, setReservationMinutes] = useState(60);

  // 15-minute reservation hold countdown
  useEffect(() => {
    if (screen !== 'Hold') {
      return;
    }

    if (holdSeconds <= 0) {
      setRooms((oldRooms) =>
        oldRooms.map((room) =>
          room.number === selectedRoom
            ? { ...room, status: 'Available' }
            : room
        )
      );

      setSelectedRoom(null);
      setScreen('Rooms');

      Alert.alert(
        'Reservation Expired',
        'You did not check in within 15 minutes. The room is available again.'
      );

      return;
    }

    const timer = setInterval(() => {
      setHoldSeconds((seconds) => seconds - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [screen, holdSeconds, selectedRoom]);

  // Active reservation countdown
  useEffect(() => {
    if (screen !== 'Active') {
      return;
    }

    if (remainingSeconds <= 0) {
      setRooms((oldRooms) =>
        oldRooms.map((room) =>
          room.number === selectedRoom
            ? { ...room, status: 'Available' }
            : room
        )
      );

      setSelectedRoom(null);
      setScreen('Rooms');

      Alert.alert(
        'Reservation Finished',
        'Your reservation is over. The room is available again.'
      );

      return;
    }

    const timer = setInterval(() => {
      setRemainingSeconds((seconds) => seconds - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [screen, remainingSeconds, selectedRoom]);

  // Select a room
  function chooseRoom(roomNumber) {
    setSelectedRoom(roomNumber);
    setScanned(false);
    setCustomMinutes('');
    setSelectedTime(60);
    setScreen('Time');
  }

  // Confirm reservation and hold the room for 15 minutes
  function startReservation() {
    let minutes = selectedTime;

    if (customMinutes.trim() !== '') {
      minutes = Number(customMinutes);
    }

    if (!Number.isFinite(minutes) || minutes < 1 || minutes > 120) {
      Alert.alert(
        'Invalid Time',
        'Enter a time between 1 and 120 minutes.'
      );
      return;
    }

    const selectedRoomInfo = rooms.find(
      (room) => room.number === selectedRoom
    );

    if (!selectedRoomInfo || selectedRoomInfo.status !== 'Available') {
      Alert.alert('Room Unavailable', 'Please select another room.');
      setScreen('Rooms');
      return;
    }

    setReservationMinutes(minutes);

    setRooms((oldRooms) =>
      oldRooms.map((room) =>
        room.number === selectedRoom
          ? { ...room, status: 'Reserved' }
          : room
      )
    );

    setHoldSeconds(15 * 60);
    setScreen('Hold');
  }

  // Open QR scanner after reservation
  function startCheckIn() {
    setScanned(false);
    setScreen('Scanner');
  }

  // Check the QR code
  function scanQRCode(result) {
    if (scanned) {
      return;
    }

    const qrText = result.data.trim().toUpperCase();
    const expectedCode = `ROOM-${selectedRoom}`;

    if (qrText === expectedCode) {
      setScanned(true);

      setRooms((oldRooms) =>
        oldRooms.map((room) =>
          room.number === selectedRoom
            ? { ...room, status: 'Occupied' }
            : room
        )
      );

      setRemainingSeconds(reservationMinutes * 60);
      setScreen('Active');
    } else {
      Alert.alert(
        'Wrong QR Code',
        `Please scan the QR code for Room ${selectedRoom}.`
      );
    }
  }

  // Cancel a reservation before check-in
  function cancelReservation() {
    Alert.alert(
      'Cancel Reservation?',
      'Are you sure you want to cancel this reservation?',
      [
        { text: 'No', style: 'cancel' },
        {
          text: 'Yes, Cancel',
          style: 'destructive',
          onPress: () => {
            setRooms((oldRooms) =>
              oldRooms.map((room) =>
                room.number === selectedRoom
                  ? { ...room, status: 'Available' }
                  : room
              )
            );

            setHoldSeconds(0);
            setSelectedRoom(null);
            setScreen('Rooms');
          },
        },
      ]
    );
  }

  // FIXED: Leave the room early
  function leaveEarly() {
    Alert.alert(
      'Leave Early?',
      'Are you sure you want to end your reservation?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Yes, Leave',
          style: 'destructive',
          onPress: () => {
            // Release the reserved room
            setRooms((oldRooms) =>
              oldRooms.map((room) =>
                room.number === selectedRoom
                  ? { ...room, status: 'Available' }
                  : room
              )
            );

            // Stop the reservation countdown
            setRemainingSeconds(0);

            // Clear the selected room
            setSelectedRoom(null);

            // Reset scanner
            setScanned(false);

            // Return to room selection
            setScreen('Rooms');

            // Do NOT call onPrevious() here.
          },
        },
      ]
    );
  }

  // Navigation
  function goBack() {
    if (screen === 'Rooms') {
      onPrevious();
    } else if (screen === 'Time') {
      setSelectedRoom(null);
      setScreen('Rooms');
    } else if (screen === 'Scanner') {
      setScanned(false);
      setScreen('Hold');
    }
  }

  // Format countdown timer
  function formatTime(seconds) {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;

    return `${String(minutes).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }

  // STEP 1: ROOM LIST
  if (screen === 'Rooms') {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Reserve a Room</Text>

        <Text style={styles.subtitle}>
          Earl K. Long Library - 2nd Floor
        </Text>

        <Text style={styles.instruction}>
          Select an available study room.
        </Text>

        <ScrollView contentContainerStyle={styles.roomList}>
          {rooms.map((room) => (
            <View key={room.number} style={styles.roomCard}>
              <View>
                <Text style={styles.roomName}>
                  Room {room.number}
                </Text>

                <Text
                  style={[
                    styles.status,
                    room.status === 'Available'
                      ? styles.available
                      : room.status === 'Reserved'
                      ? styles.reserved
                      : styles.occupied,
                  ]}
                >
                  {room.status}
                </Text>
              </View>

              <Pressable
                style={[
                  styles.selectButton,
                  room.status !== 'Available' && styles.disabledButton,
                ]}
                disabled={room.status !== 'Available'}
                onPress={() => chooseRoom(room.number)}
              >
                <Text style={styles.buttonText}>
                  {room.status === 'Available'
                    ? 'Select'
                    : 'Unavailable'}
                </Text>
              </Pressable>
            </View>
          ))}
        </ScrollView>

        <Pressable style={styles.backButton} onPress={goBack}>
          <Text style={styles.buttonText}>Previous</Text>
        </Pressable>
      </View>
    );
  }

  // STEP 2: CHOOSE RESERVATION TIME
  if (screen === 'Time') {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Choose Reservation Time</Text>

        <Text style={styles.subtitle}>Room {selectedRoom}</Text>

        <Text style={styles.instruction}>
          Select how long you need the room.
        </Text>

        <View style={styles.timeOptions}>
          {[30, 60, 90, 120].map((minutes) => (
            <Pressable
              key={minutes}
              style={[
                styles.timeButton,
                selectedTime === minutes &&
                  customMinutes === '' &&
                  styles.selectedTimeButton,
              ]}
              onPress={() => {
                setSelectedTime(minutes);
                setCustomMinutes('');
              }}
            >
              <Text
                style={[
                  styles.timeText,
                  selectedTime === minutes &&
                    customMinutes === '' &&
                    styles.selectedTimeText,
                ]}
              >
                {minutes === 30
                  ? '30 Minutes'
                  : minutes === 60
                  ? '1 Hour'
                  : minutes === 90
                  ? '1.5 Hours'
                  : '2 Hours'}
              </Text>
            </Pressable>
          ))}
        </View>

        <Text style={styles.instruction}>
          Or enter a custom time in minutes:
        </Text>

        <TextInput
          style={styles.input}
          placeholder="Example: 45"
          placeholderTextColor="#666"
          keyboardType="number-pad"
          value={customMinutes}
          onChangeText={setCustomMinutes}
          maxLength={3}
        />

        <Pressable style={styles.button} onPress={startReservation}>
          <Text style={styles.buttonText}>Confirm Reservation</Text>
        </Pressable>

        <Pressable style={styles.backButton} onPress={goBack}>
          <Text style={styles.buttonText}>Previous - Rooms</Text>
        </Pressable>
      </View>
    );
  }

  // STEP 3: RESERVED HOLD
  if (screen === 'Hold') {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Room Reserved!</Text>

        <Text style={styles.subtitle}>Room {selectedRoom}</Text>

        <Text style={styles.instruction}>
          Your room is being held for 15 minutes.
        </Text>

        <Text style={styles.instruction}>
          Please arrive at the library and scan the QR code attached to your room.
        </Text>

        <Text style={styles.timer}>
          {formatTime(holdSeconds)}
        </Text>

        <Text style={styles.instruction}>
          Time left to check in
        </Text>

        <Pressable style={styles.button} onPress={startCheckIn}>
          <Text style={styles.buttonText}>
            Scan QR Code - Check In
          </Text>
        </Pressable>

        <Pressable
          style={styles.backButton}
          onPress={cancelReservation}
        >
          <Text style={styles.buttonText}>Cancel Reservation</Text>
        </Pressable>
      </View>
    );
  }

  // STEP 4: QR SCANNER
  if (screen === 'Scanner') {
    if (!permission) {
      return <View style={styles.container} />;
    }

    if (!permission.granted) {
      return (
        <View style={styles.container}>
          <Text style={styles.title}>Camera Permission</Text>

          <Text style={styles.instruction}>
            Allow camera access to scan the QR code for Room {selectedRoom}.
          </Text>

          <Pressable style={styles.button} onPress={requestPermission}>
            <Text style={styles.buttonText}>Allow Camera</Text>
          </Pressable>

          <Pressable style={styles.backButton} onPress={goBack}>
            <Text style={styles.buttonText}>Previous</Text>
          </Pressable>
        </View>
      );
    }

    return (
      <View style={styles.container}>
        <Text style={styles.title}>Scan QR Code</Text>

        <Text style={styles.subtitle}>Room {selectedRoom}</Text>

        <Text style={styles.instruction}>
          Scan the QR code attached to your selected room.
        </Text>

        <View style={styles.cameraContainer}>
          <CameraView
            style={styles.camera}
            facing="back"
            barcodeScannerSettings={{
              barcodeTypes: ['qr'],
            }}
            onBarcodeScanned={scanned ? undefined : scanQRCode}
          />
        </View>

        <Pressable style={styles.backButton} onPress={goBack}>
          <Text style={styles.buttonText}>Previous</Text>
        </Pressable>
      </View>
    );
  }

  // STEP 5: ACTIVE RESERVATION
  if (screen === 'Active') {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Reservation Active</Text>

        <Text style={styles.subtitle}>Room {selectedRoom}</Text>

        <Text style={styles.instruction}>Time Remaining</Text>

        <Text style={styles.timer}>
          {formatTime(remainingSeconds)}
        </Text>

        <Text style={styles.instruction}>
          Your reservation is in progress.
        </Text>

        <Pressable style={styles.button} onPress={leaveEarly}>
          <Text style={styles.buttonText}>Leave Early</Text>
        </Pressable>
      </View>
    );
  }

  return null;
}

// STYLES
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#89CFF0',
    padding: 20,
    paddingTop: 55,
  },
  title: {
    fontSize: 27,
    fontWeight: 'bold',
    color: 'black',
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    textAlign: 'center',
    color: 'black',
    marginBottom: 20,
  },
  instruction: {
    fontSize: 16,
    color: 'black',
    textAlign: 'center',
    marginVertical: 15,
  },
  roomList: {
    paddingBottom: 15,
  },
  roomCard: {
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  roomName: {
    fontSize: 19,
    fontWeight: 'bold',
    color: 'black',
  },
  status: {
    fontSize: 15,
    fontWeight: 'bold',
    marginTop: 5,
  },
  available: {
    color: 'green',
  },
  occupied: {
    color: 'red',
  },
  reserved: {
    color: '#C47A00',
  },
  selectButton: {
    backgroundColor: 'black',
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 9,
  },
  disabledButton: {
    backgroundColor: '#777',
  },
  button: {
    backgroundColor: 'black',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 15,
  },
  backButton: {
    backgroundColor: '#333',
    padding: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 12,
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  cameraContainer: {
    height: 350,
    width: '100%',
    overflow: 'hidden',
    borderRadius: 15,
    marginVertical: 15,
  },
  camera: {
    flex: 1,
  },
  timeOptions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  timeButton: {
    backgroundColor: 'white',
    width: '48%',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    alignItems: 'center',
  },
  selectedTimeButton: {
    backgroundColor: '#333',
  },
  timeText: {
    color: 'black',
    fontWeight: 'bold',
  },
  selectedTimeText: {
    color: 'white',
  },
  input: {
    backgroundColor: 'white',
    borderRadius: 10,
    padding: 14,
    fontSize: 17,
    marginTop: 5,
    color: 'black',
  },
  timer: {
    fontSize: 60,
    fontWeight: 'bold',
    color: 'black',
    textAlign: 'center',
    marginVertical: 25,
  },
});


//add refresh button zMT0yZa7YFuRC4vs