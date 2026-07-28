import { View, Text, ScrollView } from 'react-native';

const FAQS = [
  { id: '1', q: 'How do I register for courses?', a: 'Go to the student portal and select Course Registration for the current semester.' },
  { id: '2', q: 'How do I reset my portal password?', a: 'Use the Forgot Password link on the login page, or visit the ICT help desk.' },
  { id: '3', q: 'Where do I collect my student ID card?', a: 'Student ID cards are issued at the Registry during the first two weeks of the semester.' },
];

export default function HelpScreen() {
  return (
    <ScrollView style={{ padding: 16 }}>
      <Text style={{ fontSize: 20, marginBottom: 12 }}>Help & Support</Text>
      {FAQS.map((f) => (
        <View key={f.id} style={{ marginBottom: 16 }}>
          <Text>{f.q}</Text>
          <Text>{f.a}</Text>
        </View>
      ))}
    </ScrollView>
  );
}
