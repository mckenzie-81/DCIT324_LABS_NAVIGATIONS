import { View, Text, Button } from 'react-native';

export default function EventDetailsScreen({ route, navigation }) {
  const { event } = route.params;

  return (
    <View style={{ padding: 16 }}>
      <Text style={{ fontSize: 20, marginBottom: 12 }}>{event.title}</Text>
      <Text>{event.date}</Text>
      <Text style={{ marginTop: 8 }}>{event.description}</Text>
      <View style={{ marginTop: 24 }}>
        <Button title="Back" onPress={() => navigation.goBack()} />
      </View>
    </View>
  );
}
