import { ArrowLeft, Calendar, MapPin, Clock } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { User, Event, getUserById } from '../data/mockData';

interface AttendeeProfileProps {
  attendee: User;
  events: Event[];
  onBack: () => void;
  onEventClick: (eventId: string) => void;
}

export function AttendeeProfile({ attendee, events, onBack, onEventClick }: AttendeeProfileProps) {
  // Events created by this attendee
  const createdEvents = events.filter(e => e.createdBy === attendee.id);
  
  // Events the attendee has attended (past events based on date)
  const attendedEvents = events.filter(e => {
    const eventDate = new Date(e.date);
    const today = new Date();
    return e.attendees.includes(attendee.id) && eventDate < today;
  });
  
  // Events the attendee will attend (future events)
  const upcomingEvents = events.filter(e => {
    const eventDate = new Date(e.date);
    const today = new Date();
    return e.attendees.includes(attendee.id) && eventDate >= today;
  });

  const renderEventCard = (event: Event) => {
    const creator = getUserById(event.createdBy);
    const eventDate = new Date(event.date);
    const formattedDate = eventDate.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric', 
      year: 'numeric' 
    });

    return (
      <Card 
        key={event.id} 
        className="cursor-pointer hover:shadow-md transition-shadow"
        onClick={() => onEventClick(event.id)}
      >
        <CardHeader className="pb-3">
          <div className="flex items-start justify-between gap-2">
            <div className="flex-1 min-w-0">
              <CardTitle className="line-clamp-1">{event.title}</CardTitle>
              <CardDescription className="line-clamp-2 mt-1">
                {event.description}
              </CardDescription>
            </div>
            {event.isPro && (
              <Badge variant="secondary">Pro</Badge>
            )}
          </div>
        </CardHeader>
        <CardContent className="space-y-2">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Calendar className="w-4 h-4" />
            <span>{formattedDate}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Clock className="w-4 h-4" />
            <span>{event.time}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <MapPin className="w-4 h-4" />
            <span className="line-clamp-1">{event.location}</span>
          </div>
          <Separator className="my-2" />
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">
              {event.attendees.length} attending
            </span>
            <Badge variant="outline">{event.category}</Badge>
          </div>
        </CardContent>
      </Card>
    );
  };

  return (
    <div className="min-h-screen bg-background pb-8">
      <div className="border-b bg-card sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4">
          <Button variant="ghost" onClick={onBack} className="mb-4">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Profile Header */}
          <Card className="mb-6">
            <CardContent className="pt-6">
              <div className="flex flex-col sm:flex-row items-center gap-4">
                <Avatar className="w-24 h-24">
                  <AvatarImage src={attendee.avatar} alt={attendee.name} />
                  <AvatarFallback className="text-2xl">{attendee.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div className="flex-1 text-center sm:text-left">
                  <h1 className="mb-1">{attendee.name}</h1>
                  <p className="text-muted-foreground mb-3">{attendee.email}</p>
                  <div className="flex flex-wrap gap-4 justify-center sm:justify-start">
                    <div>
                      <div className="text-2xl">{createdEvents.length}</div>
                      <div className="text-sm text-muted-foreground">Events Created</div>
                    </div>
                    <div>
                      <div className="text-2xl">{attendedEvents.length}</div>
                      <div className="text-sm text-muted-foreground">Events Attended</div>
                    </div>
                    <div>
                      <div className="text-2xl">{upcomingEvents.length}</div>
                      <div className="text-sm text-muted-foreground">Upcoming</div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Events Tabs */}
          <Tabs defaultValue="upcoming" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="upcoming">
                Upcoming ({upcomingEvents.length})
              </TabsTrigger>
              <TabsTrigger value="attended">
                Attended ({attendedEvents.length})
              </TabsTrigger>
              <TabsTrigger value="created">
                Created ({createdEvents.length})
              </TabsTrigger>
            </TabsList>

            <TabsContent value="upcoming" className="mt-6">
              {upcomingEvents.length > 0 ? (
                <div className="grid gap-4">
                  {upcomingEvents.map(renderEventCard)}
                </div>
              ) : (
                <Card>
                  <CardContent className="flex flex-col items-center justify-center py-12">
                    <Calendar className="w-12 h-12 text-muted-foreground mb-3" />
                    <p className="text-muted-foreground">No upcoming events</p>
                  </CardContent>
                </Card>
              )}
            </TabsContent>

            <TabsContent value="attended" className="mt-6">
              {attendedEvents.length > 0 ? (
                <div className="grid gap-4">
                  {attendedEvents.map(renderEventCard)}
                </div>
              ) : (
                <Card>
                  <CardContent className="flex flex-col items-center justify-center py-12">
                    <Calendar className="w-12 h-12 text-muted-foreground mb-3" />
                    <p className="text-muted-foreground">No attended events</p>
                  </CardContent>
                </Card>
              )}
            </TabsContent>

            <TabsContent value="created" className="mt-6">
              {createdEvents.length > 0 ? (
                <div className="grid gap-4">
                  {createdEvents.map(renderEventCard)}
                </div>
              ) : (
                <Card>
                  <CardContent className="flex flex-col items-center justify-center py-12">
                    <Calendar className="w-12 h-12 text-muted-foreground mb-3" />
                    <p className="text-muted-foreground">No events created</p>
                  </CardContent>
                </Card>
              )}
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}
