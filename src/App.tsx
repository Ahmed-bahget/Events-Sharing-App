import { useState } from 'react';
import { Calendar, Users, Plus, Search, Filter } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './components/ui/tabs';
import { Button } from './components/ui/button';
import { Input } from './components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './components/ui/select';
import { EventCard } from './components/EventCard';
import { EventDetail } from './components/EventDetail';
import { ChatDrawer } from './components/ChatDrawer';
import { FriendsList } from './components/FriendsList';
import { CreateEventDialog } from './components/CreateEventDialog';
import { PaymentDialog } from './components/PaymentDialog';
import { UserProfile } from './components/UserProfile';
import { AttendeeProfile } from './components/AttendeeProfile';
import { Toaster } from './components/ui/sonner';
import { toast } from 'sonner@2.0.3';
import {
   users as allUsers,
  currentUser,
  users,
  events as initialEvents,
  chatMessages as initialMessages,
  getFriends,
  friends as friendsList,
  getUserById,
  Event,
  ChatMessage,
  User,
  Comment
} from './data/mockData';

export default function App() {
  const [events, setEvents] = useState(initialEvents);
  const [messages, setMessages] = useState(initialMessages);
  const [selectedEventId, setSelectedEventId] = useState<string | null>(null);
  const [createDialogOpen, setCreateDialogOpen] = useState(false);
  const [paymentDialogOpen, setPaymentDialogOpen] = useState(false);
  const [selectedPaymentEvent, setSelectedPaymentEvent] = useState<Event | null>(null);
  const [paidEvents, setPaidEvents] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [activeTab, setActiveTab] = useState('events');
  const [chatDrawerOpen, setChatDrawerOpen] = useState(false);
  const [selectedAttendee, setSelectedAttendee] = useState<User | null>(null);
  const [pendingFriendsList, setPendingFriendsList] = useState<User[]>([]);
const [friends, setFriends] = useState<User[]>(
  allUsers
    .filter((u) => u.id !== currentUser.id)
    .slice(0, 2)
); 
  const [outgoingRequests, setOutgoingRequests] = useState<User[]>(friendsList
    .filter(f => f.status === 'pending')
    .map(f => getUserById(f.id))
    .filter(Boolean) as typeof users);
  const [incomingRequests, setIncomingRequests] = useState<User[]>([]);
  const [users, setUsers] = useState<User[]>(
  allUsers.filter((u) => u.id !== currentUser.id) 
);

  const handleAddFriend = (user: User) => {
    if (!outgoingRequests.find((u) => u.id === user.id)) {
      setOutgoingRequests((prev) => [...prev, user]);
    }
  };



  const selectedEvent = events.find(e => e.id === selectedEventId);

  const handleLike = (eventId: string) => {
    setEvents(events.map(event => {
      if (event.id === eventId) {
        const hasLiked = event.likes.includes(currentUser.id);
        const hasDisliked = event.dislikes.includes(currentUser.id);

        return {
          ...event,
          likes: hasLiked
            ? event.likes.filter(id => id !== currentUser.id)
            : [...event.likes, currentUser.id],
          dislikes: hasDisliked
            ? event.dislikes.filter(id => id !== currentUser.id)
            : event.dislikes
        };
      }
      return event;
    }));

    toast.success('Reaction updated!');
  };

  const handleDislike = (eventId: string) => {
    setEvents(events.map(event => {
      if (event.id === eventId) {
        const hasLiked = event.likes.includes(currentUser.id);
        const hasDisliked = event.dislikes.includes(currentUser.id);

        return {
          ...event,
          dislikes: hasDisliked
            ? event.dislikes.filter(id => id !== currentUser.id)
            : [...event.dislikes, currentUser.id],
          likes: hasLiked
            ? event.likes.filter(id => id !== currentUser.id)
            : event.likes
        };
      }
      return event;
    }));

    toast.success('Reaction updated!');
  };

  const handleAttend = (eventId: string) => {
    const event = events.find(e => e.id === eventId);
    if (!event) return;

    const isAttending = event.attendees.includes(currentUser.id);
    const hasPaid = paidEvents.includes(eventId);

    if (event.isPro && !hasPaid && !isAttending) {
      toast.error('Please complete payment first to attend this pro event');
      return;
    }

    if (isAttending) {
      setEvents(events.map(e =>
        e.id === eventId
          ? { ...e, attendees: e.attendees.filter(id => id !== currentUser.id) }
          : e
      ));
      setPaidEvents(paidEvents.filter(id => id !== eventId));
      toast.info('You are no longer attending this event');
    } else {
      setEvents(events.map(e =>
        e.id === eventId
          ? { ...e, attendees: [...e.attendees, currentUser.id] }
          : e
      ));

      toast.success('You are now attending this event!');
    }
  };

  const handlePayment = (eventId: string) => {
    const event = events.find(e => e.id === eventId);
    if (event) {
      setSelectedPaymentEvent(event);
      setPaymentDialogOpen(true);
    }
  };

  const handlePaymentComplete = () => {
    if (selectedPaymentEvent) {
      setPaidEvents([...paidEvents, selectedPaymentEvent.id]);

      setEvents(events.map(e =>
        e.id === selectedPaymentEvent.id && !e.attendees.includes(currentUser.id)
          ? { ...e, attendees: [...e.attendees, currentUser.id] }
          : e
      ));

      toast.success('Payment successful! You\'re now attending the event.');
    }
  };

  const handleCreateEvent = (eventData: any) => {
    const newEvent: Event = {
      id: `event-${Date.now()}`,
      ...eventData,
      image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800&h=400&fit=crop',
      createdBy: currentUser.id,
      attendees: [currentUser.id],
      likes: [],
      dislikes: [],
      comments: []
    };

    setEvents([newEvent, ...events]);
    toast.success('Event created successfully!');
  };

  const handleAddComment = (eventId: string, commentMessage: string) => {
    const newComment: Comment = {
      id: `comment-${Date.now()}`,
      userId: currentUser.id,
      eventId,
      message: commentMessage,
      timestamp: new Date().toISOString()
    };

    setEvents(events.map(e =>
      e.id === eventId
        ? { ...e, comments: [...e.comments, newComment] }
        : e
    ));

    toast.success('Comment added!');
  };

  const handleSendMessage = (receiverId: string, message: string) => {
    const newMessage: ChatMessage = {
      id: `msg-${Date.now()}`,
      senderId: currentUser.id,
      receiverId,
      message,
      timestamp: new Date().toISOString(),
      read: false
    };

    setMessages([...messages, newMessage]);
    toast.success('Message sent!');
  };

  const handleMessageClick = (friendId: string) => {
    setChatDrawerOpen(true);
  };

  const handleAttendeeClick = (userId: string) => {
    const user = getUserById(userId);
    if (user) {
      setSelectedAttendee(user);
      setSelectedEventId(null);
    }
  };

  const handleAttendeeEventClick = (eventId: string) => {
    setSelectedEventId(eventId);
    setSelectedAttendee(null); 
  };

  const handleProfileClick = () => {
    setSelectedAttendee(currentUser);
  };

  const unreadCount = messages.filter(
    msg => msg.receiverId === currentUser.id && !msg.read
  ).length;

  const filteredEvents = events.filter(event => {
    const matchesSearch = event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      event.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      event.location.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = categoryFilter === 'all' || event.category === categoryFilter;

    return matchesSearch && matchesCategory;
  });

  const categories = ['all', ...Array.from(new Set(events.map(e => e.category)))];

  if (selectedAttendee) {
    return (
      <AttendeeProfile
        attendee={selectedAttendee}
        events={events}
        currentUser={currentUser}
        onBack={() => setSelectedAttendee(null)}
        onEventClick={handleAttendeeEventClick}
        onAddFriend={(userId) => console.log('Add friend', userId)}
        onRemoveFriend={(userId) => console.log('Remove friend', userId)}
        onAcceptFriend={(userId) => console.log('Accept friend', userId)}
        isFriend={false}
        isPending={false}
        isRequestReceived={false}
      />
    );
  }


  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-card sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Calendar className="w-8 h-8 text-primary" />
              <h1>EventShare</h1>
            </div>
            <div className="flex items-center gap-3">
              <Button onClick={() => setCreateDialogOpen(true)}>
                <Plus className="w-4 h-4 mr-2" />
                <span className="hidden sm:inline">Create Event</span>
              </Button>
              <UserProfile
                user={currentUser}
                onChatClick={() => setChatDrawerOpen(true)}
                onProfileClick={handleProfileClick}
                unreadCount={unreadCount}
              />
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-6">
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full max-w-md mx-auto grid-cols-2 mb-6">
            <TabsTrigger value="events" className="gap-2">
              <Calendar className="w-4 h-4" />
              Events
            </TabsTrigger>
            <TabsTrigger value="friends" className="gap-2">
              <Users className="w-4 h-4" />
              Friends
            </TabsTrigger>
          </TabsList>

          <TabsContent value="events" className="space-y-6">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search events..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                <SelectTrigger className="w-full sm:w-[180px]">
                  <Filter className="w-4 h-4 mr-2" />
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  {categories.filter(c => c !== 'all').map(category => (
                    <SelectItem key={category} value={category}>
                      {category}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredEvents.map((event) => (
                <EventCard
                  key={event.id}
                  event={event}
                  currentUserId={currentUser.id}
                  onEventClick={setSelectedEventId}
                  onLike={handleLike}
                  onDislike={handleDislike}
                  onAttend={handleAttend}
                  hasLiked={event.likes.includes(currentUser.id)}
                  hasDisliked={event.dislikes.includes(currentUser.id)}
                  isAttending={event.attendees.includes(currentUser.id)}
                />
              ))}
            </div>

            {filteredEvents.length === 0 && (
              <div className="text-center py-12">
                <Calendar className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
                <h3 className="mb-2">No events found</h3>
                <p className="text-muted-foreground mb-4">
                  Try adjusting your search or create a new event
                </p>
                <Button onClick={() => setCreateDialogOpen(true)}>
                  <Plus className="w-4 h-4 mr-2" />
                  Create Event
                </Button>
              </div>
            )}
          </TabsContent>

          <TabsContent value="friends">
            <div className="p-6 max-w-5xl mx-auto">
              <FriendsList
                users={users}
                friends={friends}
                outgoingRequests={outgoingRequests}
                incomingRequests={incomingRequests}
                onMessageClick={handleMessageClick}
                onAddFriend={handleAddFriend}
              />
            </div>
          </TabsContent>
        </Tabs>
      </main>

      <EventDetail
        event={selectedEvent || null}
        isOpen={selectedEventId !== null}
        onClose={() => setSelectedEventId(null)}
        onLike={handleLike}
        onDislike={handleDislike}
        onAttend={handleAttend}
        onPayment={handlePayment}
        onAttendeeClick={handleAttendeeClick}
        onAddComment={handleAddComment}
        hasLiked={selectedEvent?.likes.includes(currentUser.id) || false}
        hasDisliked={selectedEvent?.dislikes.includes(currentUser.id) || false}
        isAttending={selectedEvent?.attendees.includes(currentUser.id) || false}
        hasPaid={selectedEvent ? paidEvents.includes(selectedEvent.id) : false}
      />

      <ChatDrawer
        isOpen={chatDrawerOpen}
        onClose={() => setChatDrawerOpen(false)}
        currentUser={currentUser}
        friends={friends}
        messages={messages}
        onSendMessage={handleSendMessage}
      />

      <CreateEventDialog
        isOpen={createDialogOpen}
        onClose={() => setCreateDialogOpen(false)}
        onCreateEvent={handleCreateEvent}
      />

      <PaymentDialog
        isOpen={paymentDialogOpen}
        onClose={() => setPaymentDialogOpen(false)}
        amount={selectedPaymentEvent?.price || 0}
        eventTitle={selectedPaymentEvent?.title || ''}
        onPaymentComplete={handlePaymentComplete}
      />

      <Toaster />
    </div>
  );
}
