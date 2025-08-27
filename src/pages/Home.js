import { View, Text, TouchableOpacity } from "react-native";
import { styles } from '../styles/styles';

import { useNavigation } from '@react-navigation/native'
import { removeItem } from "../components/AsyncStorage";
export default function Home() {
  const navigation = useNavigation();

  const handleReset = async () => {
    await removeItem("Logado")
    navigation.navigate("login")
  };

  return (
    <View style={styles.container}>
      <Text>Seja bem-vindo ao CineGallery!</Text>
      <TouchableOpacity title="carousel" onPress={() => navigation.navigate("carousel")} style={styles.botao}>
        <Text>Ver Galeria de Filmes</Text>
      </TouchableOpacity>
      <TouchableOpacity title="login" onPress={handleReset} style={styles.botao}>
        <Text>Sair</Text>
      </TouchableOpacity>
    </View>
  );
}
