import React, {useState} from "react";
import {
  ActivityIndicator,
  Pressable,
  SafeAreaView,
  Text,
  View,
} from "react-native";


const cities = [
  {name:"Tirane", latitude: 41.3275, longitude: 19.8187},
  {name:"Prishtine", latitude: 42.6629, longitude: 21.1655},
  {name:"Berlin", latitude: 52.52, longitude: 13.41},
  {name:"Rome", latitude: 41.9028, longitude: 12.4964},
  {name:"Paris", latitude: 48.85661, longitude: 2.35222},
  {name:"Lipjan", latitude: 42.5215, longitude: 21.1257},
];

export default function App() {
  const[selectedCity, setSelectedCity] = useState(cities[0]);
  const[weather, setWeather] = useState(null);
  const[loading, setLoading] = useState(false);

  function getWeather(city) {
    setSelectedCity(city);
    setLoading(true);
    setWeather(null);

    const url =
    "https://api.open-meteo.com/v1/forecast" +
    `?latitude=${city.latitude}` +
    `&longitude=${city.longitude}`+
    "&current_weather=true";

    fetch(url)
    .then((response)=> response.json())
    .then((data)=>{
      setWeather(data.current_weather);
      setLoading(false);
    });
  }

  return (
    <SafeAreaView style={styles.page}>
      <View style={styles.container}>
        <Text style={styles.title}>Aplikacion Moti Demo</Text>
        <Text style={styles.subtitle}>Open-Meteo API + React Native</Text>

        <View style={styles.cityRow}>
          {cities.map((city)=> (
            <Pressable
            key={city.name}
            style={[
              styles.cityButton,
              selectedCity.name == city.name && styles.activeButton,
            ]}
            onPress={() => getWeather(city)}
            >
              <Text
              style={[
                styles.cityButtonText,
                selectedCity.name === city.name && styles.activeButtonText,
              ]}
              >
                {city.name}
              </Text>
            </Pressable>
          ))}
        </View>

        <Pressable style={styles.mainButton} onPress={() => getWeather(selectedCity)}>
          <Text style={styles.mainButton}>Shfaq motin</Text>
        </Pressable>

        <View style={styles.resultBox}>
          {loading && <ActivityIndicator size="large" color="#2563eb"/>}

          {!loading && !weather && (
            <Text style={styles.infoText}>Zgjidh nje qytet dhe shtyp butonin.</Text>
          )}

          {!loading && weather && (
            <View>
              <Text style={styles.cityName}>{selectedCity.name}</Text>
              <Text style={styles.temperature}>{weather.temperature}C°</Text>

              <Text style={styles.detail}>Era: {weather.windspeed} km/h</Text>
              <Text style={styles.detail}>Drejtimi eres {weather.winddiretion}°</Text>
              <Text style={styles.temperature}>Koha e matjes:{weather.time}</Text>
            </View>
          )}

          
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = {
  page: {
    flex: 1,
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  },
  container: {
    flex: 1,
    padding: 20,
    alignItems: 'center',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff',
    marginTop: 20,
    marginBottom: 10,
    textShadow: '2px 2px 4px rgba(0,0,0,0.2)',
    letterSpacing: 1,
    background: 'linear-gradient(135deg, #fff, #e0e0e0)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
  },
  subtitle: {
    fontSize: 16,
    color: 'rgba(255,255,255,0.9)',
    marginBottom: 30,
    fontStyle: 'italic',
  },
  cityRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 12,
    marginBottom: 25,
  },
  cityButton: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 25,
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.3)',
    transition: 'all 0.3s ease',
  },
  activeButton: {
    backgroundColor: '#fff',
    borderColor: '#fff',
    transform: 'scale(1.05)',
    boxShadow: '0 4px 15px rgba(0,0,0,0.2)',
  },
  cityButtonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 14,
    transition: 'color 0.3s ease',
  },
  activeButtonText: {
    color: '#667eea',
  },
  mainButton: {
    backgroundColor: '#fff',
    paddingHorizontal: 30,
    paddingVertical: 14,
    borderRadius: 30,
    marginTop: 10,
    marginBottom: 25,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 5,
    transition: 'transform 0.2s ease',
  },
  mainButtonText: {
    color: '#667eea',
    fontSize: 18,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  resultBox: {
    width: '100%',
    minHeight: 300,
    backgroundColor: 'rgba(255,255,255,0.95)',
    borderRadius: 30,
    padding: 25,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 8,
    backdropFilter: 'blur(10px)',
  },
  infoText: {
    color: '#999',
    fontSize: 16,
    textAlign: 'center',
    fontStyle: 'italic',
  },
  cityName: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
    textAlign: 'center',
    letterSpacing: 2,
  },
  temperature: {
    fontSize: 64,
    fontWeight: 'bold',
    background: 'linear-gradient(135deg, #667eea, #764ba2)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    textAlign: 'center',
    marginVertical: 10,
  },
  detail: {
    fontSize: 16,
    color: '#666',
    marginTop: 8,
    textAlign: 'center',
    paddingHorizontal: 20,
  },
  // Hover effects (will work on web)
  '@media (hover: hover)': {
    cityButton: {
      ':hover': {
        backgroundColor: 'rgba(255,255,255,0.35)',
        transform: 'translateY(-2px)',
      },
    },
    mainButton: {
      ':hover': {
        transform: 'scale(1.05)',
        shadowOpacity: 0.4,
      },
    },
  },
};