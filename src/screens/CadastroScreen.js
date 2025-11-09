import React, { useState, useContext } from "react";
import {
  View,
  Button,
  StyleSheet,
  Alert,
  TextInput,
  Platform,
  TouchableOpacity,
  Text,
} from "react-native";
import { CadastrosContext } from "../components/CadastrosContext";

export default function CadastroScreen({ navigation }) {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [telefone, setTelefone] = useState("");

  const { adicionarCadastro } = useContext(CadastrosContext);

  const validarEmail = (email) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  };

  const validarTelefone = (telefone) => {
    // Aceita formatos como: (11) 91234-5678, 11912345678, 91234-5678
    const regex = /^\(?\d{2}\)?\s?\d{4,5}-?\d{4}$/;
    return regex.test(telefone);
  };

  const handleCadastro = () => {
    if (nome.trim() === "" || email.trim() === "" || telefone.trim() === "") {
      Platform.OS === "web"
        ? window.alert("Por favor, preencha todos os campos.")
        : Alert.alert("Erro!", "Por favor, preencha todos os campos.");
      return;
    }

    if (!validarEmail(email)) {
      Platform.OS === "web"
        ? window.alert("E-mail inválido. Exemplo: usuario@dominio.com")
        : Alert.alert("Erro!", "E-mail inválido. Exemplo: usuario@dominio.com");
      return;
    }

    if (!validarTelefone(telefone)) {
      Platform.OS === "web"
        ? window.alert("Telefone inválido. Exemplo: (11) 91234-5678")
        : Alert.alert("Erro!", "Telefone inválido. Exemplo: (11) 91234-5678");
      return;
    }

    const novoCadastro = {
      id: Math.random().toString(),
      nome,
      email,
      telefone,
    };

    adicionarCadastro(novoCadastro);

    Platform.OS === "web"
      ? window.alert("Cadastrado com sucesso!")
      : Alert.alert("Sucesso", "Cadastrado com sucesso!");

    setNome("");
    setEmail("");
    setTelefone("");
  };

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        value={nome}
        onChangeText={setNome}
        placeholder="Digite o nome completo"
      />

      <TextInput
        style={styles.input}
        value={email}
        onChangeText={setEmail}
        placeholder="Digite o E-mail"
        keyboardType="email-address"
        autoCapitalize="none"
      />

      <TextInput
        style={styles.input}
        value={telefone}
        onChangeText={setTelefone}
        placeholder="Digite o telefone"
        keyboardType="phone-pad"
      />

      <TouchableOpacity style={styles.styleButtom} onPress={handleCadastro}>
        <Text style={styles.buttomText}>Cadastrar</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.styleButtom}
        onPress={() => navigation.navigate("Detalhes")}
      >
        <Text style={styles.buttomText}>Detalhes</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f0f0f0",
  },
  input: {
    height: 40,
    borderColor: "gray",
    borderWidth: 1,
    paddingHorizontal: 10,
    marginBottom: 10,
    borderRadius: 5,
    width: "60%",
  },
  styleButtom: {
    backgroundColor: "#0078FF",
    padding: 15,
    borderRadius: 12,
    width: "30%",
    alignItems: "center",
    marginBottom: 20,
  },
  buttomText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
});
