import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import Home from './src/telas/HomeScreen';
import Login from './src/telas/LoginScreen';
import Pets from './src/telas/PetListScreen';
import Detail from './src/telas/PetDetailScreen';
import Adopt from './src/telas/AdoptionFormScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Home" component={Home} options={{ headerShown: false }} />
        <Stack.Screen name="Login" component={Login} options={{ headerShown: false }} />
        <Stack.Screen name="Pets" component={Pets} options={{ headerShown: false }} />
        <Stack.Screen name="Detail" component={Detail} options={{ headerShown: false }} />
        <Stack.Screen name="Adopt" component={Adopt} options={{ headerShown: false }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}