import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { StyleSheet, Text, View, TextInput, Button } from 'react-native';

//Exercício 1

export default function App() {
  const [nome, setNome] = useState('');
  const alerta = () => {
    alert(`parabéns, ${nome}`);
  }
  return (
    <View style={styles.container}>
      <View style={styles.borderAll}>
        <Text style={styles.text}
          >Insira o nome do usuario
        </Text>
        <TextInput
          style={styles.input} 
          placeholder='Digite seu nome'
          value={nome}
          onChangeText={(text) => setNome(text)}
        />
        <Button
          title="Clique Aqui"
          onPress={alerta} 
        />
      </View>
        <StatusBar style="auto" 
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#2F3640',
    alignItems: 'center',
    justifyContent: 'center',
  },

  borderAll: {
    backgroundColor: '#FFFFFF',
    borderRadius: 25,
    paddingVertical: 30,
    paddingHorizontal: 25,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 8, // sombra Android
    shadowColor: '#000', // sombra iOS
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 6,
  },

  text: {
    fontSize: 22,
    fontWeight: '600',
    color: '#2F3640',
    textAlign: 'center',
    marginBottom: 15,
  },

  input: {
    height: 50,
    width: 300,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#DCDDE1',
    backgroundColor: '#F5F6FA',
    paddingHorizontal: 15,
    fontSize: 16,
    marginBottom: 20,
  },
});
