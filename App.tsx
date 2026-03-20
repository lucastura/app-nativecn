
import { StatusBar } from 'expo-status-bar';
import { Profile } from '@/app/Profile';
import "./global.css";
import { View, Text } from 'react-native';

export default function App() {
  return (
      <View>
        <Profile />
        <Text className="text-xl font-bold text-blue-500">
          @LucasTura
        </Text>
        <StatusBar style="auto" />
      </View>    
  );
}


