import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { NavigationContainer } from '@react-navigation/native';
import { ProfileProvider } from './context/ProfileContext';
import RootStack from './navigation/RootStack';

export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <ProfileProvider>
        <NavigationContainer>
          <RootStack />
        </NavigationContainer>
      </ProfileProvider>
    </GestureHandlerRootView>
  );
}
