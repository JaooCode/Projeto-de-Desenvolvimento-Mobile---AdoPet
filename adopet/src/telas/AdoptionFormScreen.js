import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';

export default function AdoptionFormScreen({ navigation }) {
  return (
    <View style={styles.container}>

      <TouchableOpacity onPress={() => navigation.goBack()}>
        <Text style={styles.back}>←</Text>
      </TouchableOpacity>

      <Text style={styles.title}>Adote seu novo amiguinho!</Text>

      <TextInput placeholder="Nome completo" style={styles.input} />
      <TextInput placeholder="Telefone" style={styles.input} />
      <TextInput placeholder="Endereço" style={styles.input} />

      <TouchableOpacity 
        style={styles.button}
        onPress={() => alert("Pedido enviado com sucesso! 🐶")}
      >
        <Text style={styles.buttonText}>ADOTAR</Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#F7F9F8'
  },

  back: {
    color: '#4CAF88',
    fontSize: 40,
    marginBottom: 5 
  },

  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#4CAF88',
    marginBottom: 20
  },

  input: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 12,
    marginBottom: 12,
    elevation: 2
  },

  button: {
    backgroundColor: '#4CAF88',
    padding: 18,
    borderRadius: 15,
    marginTop: 20,
    alignItems: 'center',
    elevation: 3
  },

  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold'
  }
});