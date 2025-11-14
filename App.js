import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import { useState, useEffect } from 'react';
import MapView, { Marker } from 'react-native-maps';
import * as Location from 'expo-location';

export default function App() {
  const [location, setLocation] = useState(null);
  const [loading, setLoading] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    getLocation();
  }, []);

  async function getLocation() {
    try {
      setLoading(true);
      setError(null);
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        setError('permision de ubicacion negado');
        setLoading(false);
        return;
      }

      let lastKnown = await Location.getCurrentPositionAsync({})
      if (lastKnown) {
        setLocation(lastKnown.coords)
        setLoading(false);
        return
      }

      let currentLocation = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced,
        maximumAge: 10000,
      });
      setLocation(currentLocation.coords);
      setLoading(false);

    } catch (error) {
      console.log(error);
      setError('Error obteniendo la ubicacion');
      setLoading(false);
    }
  }

  if (loading) {
    return (
      <View style={styles.centerContainer}>
        <Text style={styles.loadingText}>Cargando ubicacion...</Text>
      </View>
    );
  }

  if (error || !location) {
    return (
      <View style={styles.centerContainer}>
        <Text style={styles.errorText}>{error || 'Error desconocido'}</Text>
        <TouchableOpacity style={styles.button} onPress={getLocation} >
          <Text style={styles.buttonText}>Reintentar</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <MapView
        style={{ width: '100%', height: '100%' }}
        initialRegion={{
          latitude: location.latitude,
          longitude: location.longitude,
          latitudeDelta: 0.01,
          longitudeDelta: 0.01,
        }}
        showsUserLocation={true}
        showsMyLocationButton={true}
      >
        <Marker
          coordinate={{
            latitude: location.latitude,
            longitude: location.longitude,
          }}
          title="Mi Ubicacion"
          description={`Lat: ${location.latitude}, Lon: ${location.longitude}`}
          pinColor='red'
        />
      </MapView>
      <View style={styles.infoContainer}>
        <Text style={styles.infoText}>Tu ubicacion</Text>
        <Text style={styles.infoText}>Latitud: {location.latitude.toFixed(6)}</Text>
        <Text style={styles.infoText}>Longitud: {location.longitude.toFixed(6)}</Text>
      </View>

      <TouchableOpacity style={styles.refreshButton} onPress={getLocation} >
        <Text style={styles.buttonText}>Actualizar Ubicacion</Text>
      </TouchableOpacity>
    </View>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#406185ff',
  },
    map: {
      flex: 1,
    },
    loadingText: {
      fontSize: 18,
      color: '#333',
      fontWeight: '600',
  },
    errorText: {
      fontSize: 16,
      color: 'red',
      marginBottom: 20,
      textAlign: 'center',
  },infoContainer: {
      position: 'absolute',
      top: 60,
      left: 20,
      right: 20,
      backgroundColor: 'white',
      padding: 20,
      borderRadius: 12,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.25,
      shadowRadius: 3.84,
      elevation: 5,
  },
    infoTitle: {
      fontSize: 16,
      fontWeight: 'bold',
      color: '#2c3e50',
      marginBottom: 8,
  },
    infoText: {
      fontSize: 16,
      fontWeight: 'bold',
      color: '#2c3e50',
      marginBottom: 8,
  },
    refreshButton: {
      position: 'absolute',
      bottom: 40,
      alignSelf: 'center',
      backgroundColor: '#2980b9',
      paddingHorizontal: 30,
      paddingVertical: 15,
      borderRadius: 25,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.25,
      shadowRadius: 3.84,
      elevation: 5,
  },
    buttonText: {
      color: 'white',
      fontSize: 16,
      fontWeight: '600',
  },

});