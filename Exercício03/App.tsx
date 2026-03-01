import React, { useState } from 'react';
import { 
  View, 
  Text, 
  TextInput, 
  Button, 
  ScrollView, 
  StyleSheet 
} from 'react-native';

export default function App() {
  const [itens, setItens] = useState<string[]>([]);  // array de strings
  const [texto, setTexto] = useState<string>(''); 

  const adicionarItem = () => {
    if (texto.trim() === '') return; // evita item vazio

    setItens([...itens, texto]);
    setTexto(''); // limpa o input
  };

  return (
    <View style={styles.container}>
      
      <View style={styles.formRow}>
        <TextInput
          placeholder="Digite um item"
          value={texto}
          onChangeText={setTexto}
          style={styles.input}
        />

        <View style={styles.addButton}>
          <Button 
            title="Adicionar"
            onPress={adicionarItem}
          />
        </View>
      </View>

      <ScrollView style={styles.lista}>
        {itens.map((item, index) => (
          <Text key={index} style={styles.item}>
            {item}
          </Text>
        ))}
      </ScrollView>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    marginTop: 50,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 10,
    padding: 10,
    marginRight: 10,
    backgroundColor: '#fff',
  },
  addButton: {
    justifyContent: 'center',
  },
  formRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 20,
  },
  lista: {
    marginTop: 20,
  },
  item: {
    fontSize: 18,
    padding: 10,
    backgroundColor: '#f2f2f2',
    borderRadius: 8,
    marginBottom: 8,
  },
});