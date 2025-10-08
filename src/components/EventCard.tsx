import { Calendar, MapPin, ThumbsUp, ThumbsDown, Users, DollarSign } from 'lucide-react';
import { Card, CardContent, CardFooter } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Event, getUserById } from '../data/mockData';

interface EventCardProps {
  event: Event;
  currentUserId: string;
  onEventClick: (eventId: string) => void;
  onLike: (eventId: string) => void;
  onDislike: (eventId: string) => void;
  onAttend: (eventId: string) => void;
  hasLiked: boolean;
  hasDisliked: boolean;
  isAttending: boolean;
}

export function EventCard({
  event,
  currentUserId,
  onEventClick,
  onLike,
  onDislike,
  onAttend,
  hasLiked,
  hasDisliked,
  isAttending
}: EventCardProps) {
  const creator = getUserById(event.createdBy);

  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer">
      <div onClick={() => onEventClick(event.id)}>
        <div className="relative h-48 overflow-hidden">
          <img 
            src={event.image} 
            alt={event.title}
            className="w-full h-full object-cover"
          />
          {event.isPro && (
            <Badge className="absolute top-3 right-3 bg-yellow-500 hover:bg-yellow-600">
              <DollarSign className="w-3 h-3 mr-1" />
              PRO
            </Badge>
          )}
          <Badge className="absolute top-3 left-3 bg-black/70 hover:bg-black/80">
            {event.category}
          </Badge>
        </div>
        <CardContent className="p-4">
          <h3 className="mb-2">{event.title}</h3>
          <p className="text-muted-foreground line-clamp-2 mb-4">
            {event.description}
          </p>
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Calendar className="w-4 h-4" />
              <span>{new Date(event.date).toLocaleDateString('en-US', { 
                weekday: 'short', 
                year: 'numeric', 
                month: 'short', 
                day: 'numeric' 
              })} at {event.time}</span>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <MapPin className="w-4 h-4" />
              <span>{event.location}</span>
            </div>
            {event.isPro && (
              <div className="flex items-center gap-2 text-muted-foreground">
                <DollarSign className="w-4 h-4" />
                <span>${event.price?.toFixed(2)}</span>
              </div>
            )}
          </div>
          <div className="flex items-center gap-2 mt-4">
            <Avatar className="w-6 h-6">
              <AvatarImage src={creator?.avatar} />
              <AvatarFallback>{creator?.name[0]}</AvatarFallback>
            </Avatar>
            <span className="text-muted-foreground">by {creator?.name}</span>
          </div>
        </CardContent>
      </div>
      <CardFooter className="p-4 pt-0 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Button
            variant={hasLiked ? "default" : "outline"}
            size="sm"
            onClick={(e) => {
              e.stopPropagation();
              onLike(event.id);
            }}
          >
            <ThumbsUp className="w-4 h-4 mr-1" />
            {event.likes.length}
          </Button>
          <Button
            variant={hasDisliked ? "destructive" : "outline"}
            size="sm"
            onClick={(e) => {
              e.stopPropagation();
              onDislike(event.id);
            }}
          >
            <ThumbsDown className="w-4 h-4 mr-1" />
            {event.dislikes.length}
          </Button>
          <div className="flex items-center gap-1 text-muted-foreground ml-2">
            <Users className="w-4 h-4" />
            <span>{event.attendees.length}</span>
          </div>
        </div>
        <Button
          variant={isAttending ? "secondary" : "default"}
          size="sm"
          onClick={(e) => {
            e.stopPropagation();
            onAttend(event.id);
          }}
        >
          {isAttending ? 'Attending' : 'Attend'}
        </Button>
      </CardFooter>
    </Card>
  );
}
