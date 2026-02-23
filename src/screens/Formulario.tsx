import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';


interface Campo {
  id: string;
  label: string;
  valor: string;
  setValor: (text: string) => void;
}

export const Formulario = () => {
  
  const [num1, setNum1] = useState<string>('');
  const [num2, setNum2] = useState<string>('');
  const [resultado, setResultado] = useState<string>('');

  
  const misCampos: Campo[] = [
    { id: '1', label: 'Campo número 1', valor: num1, setValor: setNum1 },
    { id: '2', label: 'Campo número 2', valor: num2, setValor: setNum2 },
  ];

  const ejecutarDivision = () => {
    const n1 = parseFloat(num1);
    const n2 = parseFloat(num2);

    if (n1 === 0 && n2 === 0) {
      setResultado('INDETERMINACIÓN');
    } else if (n2 === 0) {
      setResultado('NO EXISTE DIVISIÓN PARA CERO');
    } else {
      setResultado(`El resultado es: ${n1 / n2}`);
    }
  };

  return (
    <View style={styles.container}>
      {/* Implementamos map */}
      {misCampos.map((item) => (
        <View key={item.id} style={styles.inputBox}>
          <Text style={styles.label}>{item.label}</Text>
          <TextInput
            style={styles.input}
            keyboardType="numeric"
            value={item.valor}
            onChangeText={item.setValor}
          />
        </View>
      ))}

      <Button title="Dividir" onPress={ejecutarDivision} color="#6200EE" />

      <Text style={styles.textoResultado}>{resultado}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 25, justifyContent: 'center', backgroundColor: '#fff' },
  inputBox: { marginBottom: 20 },
  label: { fontSize: 16, marginBottom: 5, fontWeight: 'bold' },
  input: { borderBottomWidth: 1, borderColor: '#ccc', padding: 8, fontSize: 18 },
  textoResultado: { marginTop: 30, fontSize: 18, textAlign: 'center', color: '#d32f2f', fontWeight: 'bold' }
});