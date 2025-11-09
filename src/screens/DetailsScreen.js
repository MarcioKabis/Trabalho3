import React, { useContext } from "react";
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { CadastrosContext } from "../components/CadastrosContext";

export default function DetailsScreen() {
  const { listaDeCadastros } = useContext(CadastrosContext);
  const navigation = useNavigation();

  const renderItem = ({ item }) => (
    <View style={styles.itemContainer}>
      <Text style={styles.cadastro}>Nome: {item.nome}</Text>
      <Text style={styles.itemCadastro}>E-mail: {item.email}</Text>
      <Text style={styles.itemCadastro}>Telefone: {item.telefone}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Meus cadastros</Text>

      {listaDeCadastros.length > 0 ? (
        <FlatList
          data={listaDeCadastros}
          renderItem={renderItem}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ paddingBottom: 80 }} 
        />
      ) : (
        <Text style={styles.noDataText}>Nenhum cadastro existente</Text>
      )}

      
      <TouchableOpacity
        style={styles.botao}
        onPress={() => navigation.navigate("Home")} 
      >
        <Text style={styles.textoBotao}>Voltar para Home</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
    backgroundColor: "#f0f0f0",
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
  },
  itemContainer: {
    padding: 15,
    backgroundColor: "#fff",
    borderRadius: 8,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#ddd",
  },
  cadastro: {
    fontSize: 18,
    fontWeight: "bold",
  },
  itemCadastro: {
    fontSize: 16,
    color: "#555",
    marginTop: 5,
  },
  noDataText: {
    textAlign: "center",
    fontSize: 16,
    color: "gray",
    marginTop: 50,
  },
  botao: {
    backgroundColor: "#007bff",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 10,
  },
  textoBotao: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
});
