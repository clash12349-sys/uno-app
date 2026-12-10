
import React from 'react';
import {
  View,
  Text,
  Image,
  Pressable,
  StyleSheet,
  ScrollView,
} from 'react-native';

export default function MapScreen({ onPrevious }) {
  return (
    <View style={styles.container}>

      <Text style={styles.title}>
        Floor Maps
      </Text>

      <Text style={styles.subtitle}>
        Earl K. Long Library
      </Text>

      <ScrollView
        style={styles.mapContainer}
        contentContainerStyle={styles.mapContent}
        maximumZoomScale={3}
        minimumZoomScale={1}
      >
        {/* <Image
          source={require('./assets/secondfloormap.jpg')}
          style={styles.map}
          resizeMode="contain"
        /> */}
      </ScrollView>

      <Pressable
        style={styles.button}
        onPress={onPrevious}
      >
        <Text style={styles.buttonText}>
          Previous
        </Text>
      </Pressable>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#89CFF0',
    alignItems: 'center',
    padding: 20,
    paddingTop: 60,
  },

  title: {
    fontSize: 27,
    fontWeight: 'bold',
    color: '#000',
  },

  subtitle: {
    fontSize: 17,
    marginTop: 8,
  },

  mapContainer: {
    flex: 1,
    width: '100%',
    marginTop: 20,
    backgroundColor: '#fff',
    borderRadius: 12,
  },

  mapContent: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  map: {
    width: '100%',
    height: 550,
  },

  button: {
    backgroundColor: '#000',
    paddingVertical: 14,
    paddingHorizontal: 40,
    borderRadius: 10,
    marginTop: 15,
    marginBottom: 10,
  },

  buttonText: {
    color: '#fff',
    fontSize: 17,
    fontWeight: 'bold',
  },
});
