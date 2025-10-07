export enum ActivityCategory {
  Music = 'Music',
  Sports = 'Sports',
  Arts = 'Arts & Crafts',
  Learning = 'Learning',
  Social = 'Social Gatherings',
  Health = 'Health & Wellness',
}

export interface Activity {
  id: string;
  title: string;
  description: string;
  category: ActivityCategory;
  date: string;
  time: string;
  location: string;
  organizer: string;
}

export enum UserRole {
  Student = 'student',
  Senior = 'senior',
  None = 'none'
}

export interface SignUpData {
  name: string;
  idNumber: string;
  gender: 'male' | 'female';
  phone: string;
}