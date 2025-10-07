import { Activity, ActivityCategory } from './types';
import React from 'react';

export const CATEGORIES = [
  {
    name: ActivityCategory.Music,
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2z" />
      </svg>
    ),
    color: 'bg-red-500 hover:bg-red-600',
  },
  {
    name: ActivityCategory.Sports,
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    color: 'bg-orange-500 hover:bg-orange-600',
  },
  {
    name: ActivityCategory.Arts,
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.5L15.232 5.232z" />
      </svg>
    ),
    color: 'bg-amber-500 hover:bg-amber-600',
  },
  {
    name: ActivityCategory.Learning,
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
      </svg>
    ),
    color: 'bg-yellow-500 hover:bg-yellow-600',
  },
  {
    name: ActivityCategory.Social,
    icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.653-.284-1.255-.758-1.684M11 16v-2c0-.653-.284-1.255-.758-1.684M11 16H2m9 0v-2c0-.653.284-1.255.758-1.684m-3.516-1.026A5 5 0 1111 5.5s-2.98 1.62-5.5 4.5c-2.52 2.88-2.5 7.5-2.5 7.5" />
        </svg>
    ),
    color: 'bg-lime-500 hover:bg-lime-600',
  },
  {
    name: ActivityCategory.Health,
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
    ),
    color: 'bg-rose-400 hover:bg-rose-500',
  },
];


export const MOCK_ACTIVITIES: Activity[] = [
  {
    id: '1',
    title: 'Morning Park Tai Chi',
    description: 'Join us for a relaxing and rejuvenating session of Tai Chi in the beautiful Central Park. Suitable for all fitness levels.',
    category: ActivityCategory.Health,
    date: '2024-08-15',
    time: '08:00 AM',
    location: 'Central Park Meadows',
    organizer: 'Sunnydale University Health Club',
  },
  {
    id: '2',
    title: 'Watercolor Painting Workshop',
    description: 'Unleash your inner artist! We will provide all the materials and guidance to create your own watercolor masterpiece.',
    category: ActivityCategory.Arts,
    date: '2024-08-16',
    time: '02:00 PM',
    location: 'Student Union, Room 201',
    organizer: 'Emily Carter',
  },
  {
    id: '3',
    title: 'Classical Music Afternoon',
    description: 'Enjoy a delightful afternoon listening to classical pieces performed by our talented student orchestra.',
    category: ActivityCategory.Music,
    date: '2024-08-18',
    time: '03:00 PM',
    location: 'University Auditorium',
    organizer: 'UCLA Music Department',
  },
  {
    id: '4',
    title: 'Beginner\'s Guide to Smartphones',
    description: 'Learn the basics of using your smartphone, from sending messages to browsing the internet in this friendly, patient-led workshop.',
    category: ActivityCategory.Learning,
    date: '2024-08-20',
    time: '10:00 AM',
    location: 'Community Library Tech Room',
    organizer: 'Tech for All Students',
  },
  {
      id: '5',
      title: 'Community Gardening Day',
      description: 'Get your hands dirty and help us beautify the community garden. A great way to socialize and enjoy the outdoors.',
      category: ActivityCategory.Social,
      date: '2024-08-22',
      time: '09:30 AM',
      location: 'Greenwood Community Garden',
      organizer: 'Ecology Student Association',
  },
  {
      id: '6',
      title: 'Lawn Bowling Tournament',
      description: 'A friendly and fun lawn bowling tournament for all skill levels. Teams will be mixed with students and seniors.',
      category: ActivityCategory.Sports,
      date: '2024-08-25',
      time: '01:00 PM',
      location: 'City Lawn Bowling Club',
      organizer: 'University Sports Council',
  }
];