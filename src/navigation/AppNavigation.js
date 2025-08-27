import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import carousel from "../pages/carousel";
import Home from "../pages/Home";
import login from "../pages/login";

import { useState, useEffect } from "react";

import { getItem } from "../components/AsyncStorage";

const Stack = createNativeStackNavigator();

export default function AppNavigation() {
  const [showLogado, setShowLogado] = useState(null)

  useEffect(() => {
    checkIfAlreadyLogado();
  }, [])

  const checkIfAlreadyLogado = async () => {
    let Logado = await getItem('Logado')

    if (Logado == 1) {
      setShowLogado(false)
    } else {
      setShowLogado(true)
    }
  }

  if (showLogado === null) {
    return null
  }

  if (!showLogado) {
    return (
      <NavigationContainer>
        <Stack.Navigator initialRouteName="Home">
          <Stack.Screen name="carousel" component={carousel} options={{ headerShown: false }} />
          <Stack.Screen name="Home" component={Home} options={{ headerShown: false }} />
          <Stack.Screen name="login" component={login} options={{ headerShown: false }} />
        </Stack.Navigator>
      </NavigationContainer>
    )
  } else {
    return (
      <NavigationContainer>
        <Stack.Navigator initialRouteName="login">
          <Stack.Screen name="carousel" component={carousel} options={{ headerShown: false }} />
          <Stack.Screen name="Home" component={Home} options={{ headerShown: false }} />
          <Stack.Screen name="login" component={login} options={{ headerShown: false }} />
        </Stack.Navigator>
      </NavigationContainer>
    )
  }

}
