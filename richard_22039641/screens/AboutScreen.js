import { View, Text } from 'react-native';

export default function AboutScreen() {
  return (
    <View style={{ padding: 16 }}>
      <Text style={{ fontSize: 20, marginBottom: 12 }}>About</Text>
      <Text>Campus Connect</Text>
      <Text>A simple student companion app for University of Ghana students.</Text>
      <Text>Richard Bright Asiedu-Bentum</Text>
      <Text>22039641</Text>
    </View>
  );
}
