import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StyleSheet, Text, View } from 'react-native';

import HomeScreen from './src/screens/HomeScreen';
import DetailsScreen from './src/screens/DetailsScreen';
import CadastroScreen from './src/screens/CadastroScreen';
import { CadastrosProvider } from './src/components/CadastrosContext';

const Stack = createNativeStackNavigator();
export default function App() {
  return (
    <CadastrosProvider>
       <NavigationContainer>
          <Stack.Navigator initialRouteName="Home">
             <Stack.Screen name ="Home" component={HomeScreen}/>
             <Stack.Screen name ="Cadastro" component={CadastroScreen}/>
             <Stack.Screen name ="Detalhes" component={DetailsScreen}/>
             
          </Stack.Navigator>
       </NavigationContainer>
    </CadastrosProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
