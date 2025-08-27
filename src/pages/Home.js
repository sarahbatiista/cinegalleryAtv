import { View, Text, TouchableOpacity } from "react-native";
import { styles } from '../styles/styles';

import { useNavigation } from '@react-navigation/native'

export default function Home() {
  const navigation = useNavigation();
  return (
    <View style={styles.container}>
      <Text>Seja bem-vindo ao CineGallery!</Text>
      <TouchableOpacity title="carousel" onPress={() => navigation.navigate("carousel")} style={styles.botao}>
        <Text>Ver Galeria de Filmes</Text>
      </TouchableOpacity>
      <TouchableOpacity title="login" onPress={() => navigation.navigate("login")} style={styles.botao}>
        <Text>Sair</Text>
      </TouchableOpacity>
    </View>
  );
}
