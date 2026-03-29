import { View, Text, StyleSheet, ImageBackground, TouchableOpacity } from 'react-native';

export default function HomeScreen({ navigation }) {
  return (
    <ImageBackground
      source={{ uri: "https://placedog.net/800" }}
      style={styles.container}
      blurRadius={2}
    >
      <Text style={styles.title}>ADOPET</Text>

      <TouchableOpacity style={styles.btn} onPress={() => navigation.navigate('Register')}>
        <Text style={styles.text}>CADASTRO</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.btnOutline} onPress={() => navigation.navigate('Login')}>
        <Text style={styles.text}>ENTRAR</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.btnOutline}>
        <Text style={styles.text}>LOGIN COM GOOGLE</Text>
      </TouchableOpacity>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  title: { fontSize: 40, color: '#4CAF88', fontWeight: 'bold', marginBottom: 40 },
  btn: {
    backgroundColor: '#4CAF88',
    padding: 15,
    width: '80%',
    borderRadius: 20,
    marginBottom: 10
  },
  btnOutline: {
    borderWidth: 1,
    borderColor: '#4CAF88',
    padding: 15,
    width: '80%',
    borderRadius: 20,
    marginBottom: 10
  },
  text: { textAlign: 'center', color: '#fff' }
});