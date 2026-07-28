import { View, Text, ScrollView } from 'react-native';

const TIMETABLE = [
  { id: '1', day: 'Monday', time: '9:30 - 11:20', course: 'DCIT 324', venue: 'NNB 2' },
  { id: '2', day: 'Tuesday', time: '7:30 - 9:20', course: 'DCIT 301', venue: 'CBAS Lab 1' },
  { id: '3', day: 'Wednesday', time: '11:30 - 13:20', course: 'DCIT 305', venue: 'JQB 12' },
  { id: '4', day: 'Thursday', time: '13:30 - 15:20', course: 'DCIT 313', venue: 'NNB 5' },
  { id: '5', day: 'Friday', time: '9:30 - 11:20', course: 'DCIT 308', venue: 'CBAS Lab 2' },
];

export default function TimetableScreen() {
  return (
    <ScrollView style={{ padding: 16 }}>
      <Text style={{ fontSize: 20, marginBottom: 12 }}>Timetable</Text>
      {TIMETABLE.map((t) => (
        <View key={t.id} style={{ marginBottom: 12 }}>
          <Text>{t.day} — {t.time}</Text>
          <Text>{t.course} — {t.venue}</Text>
        </View>
      ))}
    </ScrollView>
  );
}
