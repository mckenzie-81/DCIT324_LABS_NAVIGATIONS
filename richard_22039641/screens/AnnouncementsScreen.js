import { View, Text, ScrollView } from 'react-native';

const ANNOUNCEMENTS = [
  { id: '1', title: 'Semester Registration Opens', date: '12 Jan 2026', text: 'Register for second semester courses on the student portal.' },
  { id: '2', title: 'Library Extended Hours', date: '15 Jan 2026', text: 'Balme Library now closes at 11pm during exam season.' },
  { id: '3', title: 'Career Fair', date: '20 Jan 2026', text: 'Meet recruiters at the Great Hall from 9am.' },
  { id: '4', title: 'Fee Payment Deadline', date: '28 Jan 2026', text: 'Settle outstanding fees before the deadline to avoid deregistration.' },
  { id: '5', title: 'Campus Maintenance', date: '02 Feb 2026', text: 'Water supply interruption in Legon Hall on Saturday.' },
];

export default function AnnouncementsScreen() {
  return (
    <ScrollView style={{ padding: 16 }}>
      <Text style={{ fontSize: 20, marginBottom: 12 }}>Announcements</Text>
      {ANNOUNCEMENTS.map((a) => (
        <View key={a.id} style={{ marginBottom: 16 }}>
          <Text>{a.title}</Text>
          <Text>{a.date}</Text>
          <Text>{a.text}</Text>
        </View>
      ))}
    </ScrollView>
  );
}
