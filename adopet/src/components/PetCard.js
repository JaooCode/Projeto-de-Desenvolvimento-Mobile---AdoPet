import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';

export default function PetCard({ pet, onPress, onAdopt }) {
  return (
    <TouchableOpacity onPress={onPress} style={styles.card}>
      <Image source={{ uri: pet.image }} style={styles.image} />
      <Text style={styles.name}>{pet.name}</Text>

      <TouchableOpacity style={styles.button} onPress={onAdopt}>
        <Text style={styles.buttonText}>ADOTAR</Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    margin: 10,
    padding: 10,
    borderRadius: 20,
    elevation: 5
  },
  image: {
    width: '100%',
    height: 150,
    borderRadius: 15
  },
  name: {
    fontSize: 18,
    marginTop: 10,
    color: '#4CAF88'
  },
  button: {
    marginTop: 10,
    borderWidth: 1,
    borderColor: '#4CAF88',
    padding: 8,
    borderRadius: 10,
    alignItems: 'center'
  },
  buttonText: {
    color: '#4CAF88',
    fontWeight: 'bold'
  }
});