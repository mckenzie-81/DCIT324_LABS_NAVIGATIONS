import { createContext, useContext, useState } from 'react';

const ProfileContext = createContext(null);

export function ProfileProvider({ children }) {
  const [profile, setProfile] = useState({
    name: 'Richard Bright Asiedu-Bentum',
    indexNumber: '22039641',
    programme: 'BSc Information Technology',
    level: '300',
    bio: 'Level 300 Information Technology student at the University of Ghana.',
  });

  return (
    <ProfileContext.Provider value={{ profile, setProfile }}>
      {children}
    </ProfileContext.Provider>
  );
}

export function useProfile() {
  return useContext(ProfileContext);
}
