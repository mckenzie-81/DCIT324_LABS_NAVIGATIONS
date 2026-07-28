import { View, Text, ScrollView } from 'react-native';

const COURSES = [
  { id: '1', code: 'DCIT 324', title: 'Mobile Application Development', credits: 3 },
  { id: '2', code: 'DCIT 301', title: 'Operating Systems', credits: 3 },
  { id: '3', code: 'DCIT 305', title: 'Database Systems', credits: 3 },
  { id: '4', code: 'DCIT 313', title: 'Introduction to Artificial Intelligence', credits: 3 },
  { id: '5', code: 'DCIT 308', title: 'Data Structures and Algorithms', credits: 3 },
];

export default function CoursesScreen() {
  return (
    <ScrollView style={{ padding: 16 }}>
      <Text style={{ fontSize: 20, marginBottom: 12 }}>Enrolled Courses</Text>
      {COURSES.map((c) => (
        <View key={c.id} style={{ marginBottom: 12 }}>
          <Text>{c.code} — {c.title}</Text>
          <Text>{c.credits} credit hours</Text>
        </View>
      ))}
    </ScrollView>
  );
}
