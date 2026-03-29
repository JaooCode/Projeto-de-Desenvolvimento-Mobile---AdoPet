import { View, Text, Image, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';

export default function PetDetailScreen({ route, navigation }) {
  const { pet } = route.params;

  return (
    <ScrollView style={styles.container}>

      <TouchableOpacity onPress={() => navigation.goBack()}>
        <Text style={styles.back}>←</Text>
      </TouchableOpacity>

      <Image source={{ uri: pet.image }} style={styles.mainImage} />

      <View style={styles.infoBox}>
        <Text style={styles.name}>{pet.name}</Text>
        <Text style={styles.age}>{pet.age}</Text>
        <Text style={styles.description}>{pet.description}</Text>
      </View>

      <Text style={styles.galleryTitle}>Galeria</Text>

      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {pet.photos?.map((img, index) => (
          <Image key={index} source={{ uri: img }} style={styles.gallery} />
        ))}
      </ScrollView>

      <TouchableOpacity 
        style={styles.button}
        onPress={() => navigation.navigate('Adopt', { pet })}
      >
        <Text style={styles.buttonText}>ADOTAR</Text>
      </TouchableOpacity>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F9F8',
    padding: 15
  },

  back: {
    color: '#4CAF88',
    fontSize: 30,
    marginBottom: 10
  },

  mainImage: {
    width: '100%',
    height: 220,
    borderRadius: 20
  },

  infoBox: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 15,
    marginTop: 15,
    elevation: 3
  },

  name: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#4CAF88'
  },

  age: {
    fontSize: 14,
    color: '#666',
    marginTop: 4
  },

  description: {
    fontSize: 15,
    color: '#444',
    marginTop: 10
  },

  galleryTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 20,
    marginBottom: 10
  },

  gallery: {
    width: 140,
    height: 140,
    borderRadius: 15,
    marginRight: 10
  },

  button: {
    backgroundColor: '#4CAF88',
    padding: 18,
    borderRadius: 15,
    marginTop: 25,
    alignItems: 'center'
  },

  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold'
  }
});