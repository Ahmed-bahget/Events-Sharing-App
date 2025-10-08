export interface User {
  id: string;
  name: string;
  avatar: string;
  email: string;
}

export interface Comment {
  id: string;
  userId: string;
  eventId: string;
  message: string;
  timestamp: string;
}

export interface Event {
  id: string;
  title: string;
  description: string;
  date: string;
  time: string;
  location: string;
  image: string;
  createdBy: string;
  isPro: boolean;
  price?: number;
  attendees: string[];
  likes: string[];
  dislikes: string[];
  category: string;
  comments: Comment[];
}

export interface ChatMessage {
  id: string;
  senderId: string;
  receiverId: string;
  message: string;
  timestamp: string;
  read: boolean;
}

export interface Friend {
  id: string;
  status: 'accepted' | 'pending';
}

export const currentUser: User = {
  id: 'user-1',
  name: 'You',
  email: 'you@example.com',
  avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop'
};

export const users: User[] = [
  currentUser,
  {
    id: 'user-2',
    name: 'Sarah Johnson',
    email: 'sarah@example.com',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop'
  },
  {
    id: 'user-3',
    name: 'Mike Chen',
    email: 'mike@example.com',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop'
  },
  {
    id: 'user-4',
    name: 'Emily Davis',
    email: 'emily@example.com',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop'
  },
  {
    id: 'user-5',
    name: 'David Wilson',
    email: 'david@example.com',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop'
  },
  {
    id: 'user-6',
    name: 'Lisa Anderson',
    email: 'lisa@example.com',
    avatar: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=100&h=100&fit=crop'
  }
];

export const friends: Friend[] = [
  { id: 'user-2', status: 'accepted' },
  { id: 'user-3', status: 'accepted' },
  { id: 'user-4', status: 'accepted' },
  { id: 'user-5', status: 'accepted' },
  { id: 'user-6', status: 'pending' }
];

export const events: Event[] = [
  {
    id: 'event-1',
    title: 'Summer Music Festival',
    description: 'Join us for an amazing outdoor music festival featuring local bands and food trucks!',
    date: '2025-07-15',
    time: '14:00',
    location: 'Central Park, New York',
    image: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=800&h=400&fit=crop',
    createdBy: 'user-2',
    isPro: true,
    price: 45.00,
    attendees: ['user-2', 'user-3', 'user-4'],
    likes: ['user-3', 'user-4', 'user-5'],
    dislikes: [],
    category: 'Music',
    comments: []
  },
  {
    id: 'event-2',
    title: 'Tech Meetup: AI & Future',
    description: 'Networking event for tech enthusiasts. Discuss the latest in AI and machine learning.',
    date: '2025-06-20',
    time: '18:30',
    location: 'Innovation Hub, San Francisco',
    image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&h=400&fit=crop',
    createdBy: 'user-3',
    isPro: false,
    attendees: ['user-2', 'user-3', 'user-5'],
    likes: ['user-2', 'user-5'],
    dislikes: ['user-4'],
    category: 'Technology',
    comments: []
  },
  {
    id: 'event-3',
    title: 'Yoga & Wellness Retreat',
    description: 'A peaceful weekend retreat focused on yoga, meditation, and healthy living.',
    date: '2025-08-10',
    time: '09:00',
    location: 'Serenity Center, Los Angeles',
    image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800&h=400&fit=crop',
    createdBy: 'user-4',
    isPro: true,
    price: 120.00,
    attendees: ['user-4', 'user-6'],
    likes: ['user-4', 'user-6'],
    dislikes: [],
    category: 'Wellness',
    comments: []
  },
  {
    id: 'event-4',
    title: 'Food & Wine Tasting',
    description: 'Experience the finest local wines paired with gourmet dishes from top chefs.',
    date: '2025-06-25',
    time: '19:00',
    location: 'The Vineyard, Napa Valley',
    image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=800&h=400&fit=crop',
    createdBy: 'user-5',
    isPro: true,
    price: 85.00,
    attendees: ['user-2', 'user-5'],
    likes: ['user-2', 'user-3', 'user-5'],
    dislikes: [],
    category: 'Food',
    comments: []
  },
  {
    id: 'event-5',
    title: 'Community Beach Cleanup',
    description: 'Help us keep our beaches clean! Free event open to everyone.',
    date: '2025-07-05',
    time: '08:00',
    location: 'Sunset Beach, California',
    image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&h=400&fit=crop',
    createdBy: 'user-1',
    isPro: false,
    attendees: ['user-2', 'user-3', 'user-4', 'user-5'],
    likes: ['user-2', 'user-3', 'user-4', 'user-5'],
    dislikes: [],
    category: 'Community',
    comments: []
  },
  {
    id: 'event-6',
    title: 'Photography Workshop',
    description: 'Learn professional photography techniques from award-winning photographers.',
    date: '2025-09-15',
    time: '10:00',
    location: 'Photo Studio, Seattle',
    image: 'https://images.unsplash.com/photo-1452587925148-ce544e77e70d?w=800&h=400&fit=crop',
    createdBy: 'user-6',
    isPro: true,
    price: 150.00,
    attendees: ['user-3', 'user-6'],
    likes: ['user-3'],
    dislikes: [],
    category: 'Arts',
    comments: []
  }
];

export const chatMessages: ChatMessage[] = [
  {
    id: 'msg-1',
    senderId: 'user-2',
    receiverId: 'user-1',
    message: 'Hey! Are you going to the music festival?',
    timestamp: '2025-06-08T10:30:00',
    read: true
  },
  {
    id: 'msg-2',
    senderId: 'user-1',
    receiverId: 'user-2',
    message: 'Yes! Already bought my ticket. So excited!',
    timestamp: '2025-06-08T10:35:00',
    read: true
  },
  {
    id: 'msg-3',
    senderId: 'user-2',
    receiverId: 'user-1',
    message: 'Awesome! Want to go together?',
    timestamp: '2025-06-08T10:36:00',
    read: true
  },
  {
    id: 'msg-4',
    senderId: 'user-3',
    receiverId: 'user-1',
    message: 'Thanks for joining the tech meetup!',
    timestamp: '2025-06-08T14:20:00',
    read: true
  },
  {
    id: 'msg-5',
    senderId: 'user-1',
    receiverId: 'user-3',
    message: 'Looking forward to it! The AI topic sounds fascinating.',
    timestamp: '2025-06-08T14:25:00',
    read: true
  },
  {
    id: 'msg-6',
    senderId: 'user-4',
    receiverId: 'user-1',
    message: 'I heard you signed up for the yoga retreat! 🧘‍♀️',
    timestamp: '2025-06-08T16:45:00',
    read: false
  }
];

export function getUserById(id: string): User | undefined {
  return users.find(user => user.id === id);
}

export function getEventById(id: string): Event | undefined {
  return events.find(event => event.id === id);
}

export function getFriends(): User[] {
  return friends
    .filter(f => f.status === 'accepted')
    .map(f => getUserById(f.id))
    .filter(Boolean) as User[];
}
