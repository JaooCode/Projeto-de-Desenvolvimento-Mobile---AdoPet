import { View, Text, TextInput, StyleSheet, TouchableOpacity } from 'react-native';

export default function LoginScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Login</Text>

      <TextInput placeholder="Email" style={styles.input} />
      <TextInput placeholder="Senha" secureTextEntry style={styles.input} />

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate('Pets')}
      >
        <Text style={styles.text}>ENTRAR</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 20 },
  title: { fontSize: 30, marginBottom: 20, color: '#4CAF88' },
  input: {
    backgroundColor: '#eee',
    padding: 10,
    borderRadius: 10,
    marginBottom: 10
  },
  button: {
    backgroundColor: '#4CAF88',
    padding: 15,
    borderRadius: 10
  },
  text: { color: '#fff', textAlign: 'center' }
});