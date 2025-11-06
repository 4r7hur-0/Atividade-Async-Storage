import React, { useState } from "react";
import { View, Text, TextInput, Button, StyleSheet, Alert } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function App() {
  const [nome, setNome] = useState("");
  const [endereco, setEndereco] = useState("");
  const [idade, setIdade] = useState("");

const gravarDados = async () => {
  try {
    const dados = { nome, endereco, idade };

    // ✅ mostrar no terminal / console
    console.log("Dados salvos:", dados);

    await AsyncStorage.setItem("@dadosUser", JSON.stringify(dados));

    Alert.alert("Sucesso", "Dados gravados!");
  } catch (e) {
    console.log("Erro ao salvar:", e);
    Alert.alert("Erro", "Não foi possível salvar.");
  }
};
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Cadastro</Text>

      <TextInput style={styles.input} placeholder="Nome" value={nome} onChangeText={setNome} />
      <TextInput style={styles.input} placeholder="Endereço" value={endereco} onChangeText={setEndereco} />
      <TextInput style={styles.input} placeholder="Idade" keyboardType="numeric" value={idade} onChangeText={setIdade} />

      <Button title="Gravar" onPress={gravarDados} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: "center" },
  titulo: { fontSize: 22, fontWeight: "bold", marginBottom: 20, textAlign: "center" },
  input: { borderWidth: 1, borderColor: "#888", borderRadius: 5, padding: 12, marginBottom: 15 }
});

