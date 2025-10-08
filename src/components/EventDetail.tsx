import { useState } from 'react';
import { Calendar, MapPin, ThumbsUp, ThumbsDown, Users, DollarSign, MessageCircle, Send } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { ScrollArea } from './ui/scroll-area';
import { Separator } from './ui/separator';
import { Event, getUserById, currentUser, Comment } from '../data/mockData';

interface EventDetailProps {
  event: Event | null;
  isOpen: boolean;
  onClose: () => void;
  onLike: (eventId: string) => void;
  onDislike: (eventId: string) => void;
  onAttend: (eventId: string) => void;
  onPayment: (eventId: string) => void;
  onAttendeeClick: (userId: string) => void;
  onAddComment: (eventId: string, comment: string) => void;
  hasLiked: boolean;
  hasDisliked: boolean;
  isAttending: boolean;
  hasPaid: boolean;
}

export function EventDetail({
  event,
  isOpen,
  onClose,
  onLike,
  onDislike,
  onAttend,
  onPayment,
  onAttendeeClick,
  onAddComment,
  hasLiked,
  hasDisliked,
  isAttending,
  hasPaid
}: EventDetailProps) {
  const [commentText, setCommentText] = useState('');

  if (!event) return null;

  const creator = getUserById(event.createdBy);
  const attendeeUsers = event.attendees.map(id => getUserById(id)).filter(Boolean);

  const handleCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (commentText.trim()) {
      onAddComment(event.id, commentText);
      setCommentText('');
    }
  };

  // Check if user can attend (for pro events, must be paid or not attending yet)
  const canAttend = !event.isPro || hasPaid || !isAttending;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl max-h-[90vh] p-0">
        <DialogHeader className="p-6 pb-0">
          <DialogTitle>{event.title}</DialogTitle>
        </DialogHeader>
        <ScrollArea className="max-h-[calc(90vh-80px)]">
          <div className="p-6 pt-4">
            <div className="relative h-64 rounded-lg overflow-hidden mb-6">
              <img 
                src={event.image} 
                alt={event.title}
                className="w-full h-full object-cover"
              />
              {event.isPro && (
                <Badge className="absolute top-3 right-3 bg-yellow-500 hover:bg-yellow-600">
                  <DollarSign className="w-3 h-3 mr-1" />
                  PRO - ${event.price?.toFixed(2)}
                </Badge>
              )}
              <Badge className="absolute top-3 left-3 bg-black/70 hover:bg-black/80">
                {event.category}
              </Badge>
            </div>

            <div className="space-y-4">
              <div>
                <h4 className="mb-2">About this event</h4>
                <p className="text-muted-foreground">{event.description}</p>
              </div>

              <Separator />

              <div className="space-y-3">
                <h4>Event Details</h4>
                <div className="flex items-center gap-3">
                  <Calendar className="w-5 h-5 text-muted-foreground" />
                  <div>
                    <p className="text-muted-foreground">Date & Time</p>
                    <p>
                      {new Date(event.date).toLocaleDateString('en-US', { 
                        weekday: 'long', 
                        year: 'numeric', 
                        month: 'long', 
                        day: 'numeric' 
                      })} at {event.time}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin className="w-5 h-5 text-muted-foreground" />
                  <div>
                    <p className="text-muted-foreground">Location</p>
                    <p>{event.location}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Avatar className="w-5 h-5 cursor-pointer" onClick={() => onAttendeeClick(creator!.id)}>
                    <AvatarImage src={creator?.avatar} />
                    <AvatarFallback>{creator?.name[0]}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="text-muted-foreground">Organized by</p>
                    <p 
                      className="cursor-pointer hover:underline"
                      onClick={() => onAttendeeClick(creator!.id)}
                    >
                      {creator?.name}
                    </p>
                  </div>
                </div>
              </div>

              <Separator />

              <div>
                <h4 className="mb-3">Attendees ({event.attendees.length})</h4>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {attendeeUsers.map((user) => (
                    <div 
                      key={user!.id} 
                      className="flex items-center gap-2 cursor-pointer hover:bg-accent p-2 rounded-md transition-colors"
                      onClick={() => onAttendeeClick(user!.id)}
                    >
                      <Avatar className="w-8 h-8">
                        <AvatarImage src={user!.avatar} />
                        <AvatarFallback>{user!.name[0]}</AvatarFallback>
                      </Avatar>
                      <span>{user!.name}</span>
                    </div>
                  ))}
                </div>
              </div>

              <Separator />

              <div className="flex items-center gap-4">
                <Button
                  variant={hasLiked ? "default" : "outline"}
                  onClick={() => onLike(event.id)}
                  className="flex-1"
                >
                  <ThumbsUp className="w-4 h-4 mr-2" />
                  Like ({event.likes.length})
                </Button>
                <Button
                  variant={hasDisliked ? "destructive" : "outline"}
                  onClick={() => onDislike(event.id)}
                  className="flex-1"
                >
                  <ThumbsDown className="w-4 h-4 mr-2" />
                  Dislike ({event.dislikes.length})
                </Button>
              </div>

              {event.isPro && !hasPaid && !isAttending && (
                <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-4">
                  <p className="mb-3">
                    This is a premium event. You need to pay to attend this event.
                  </p>
                  <Button 
                    onClick={() => onPayment(event.id)}
                    className="w-full"
                  >
                    <DollarSign className="w-4 h-4 mr-2" />
                    Pay ${event.price?.toFixed(2)} with Stripe
                  </Button>
                </div>
              )}

              {event.isPro && isAttending && !hasPaid && (
                <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-4">
                  <p className="mb-3">
                    Please complete payment to confirm your attendance.
                  </p>
                  <Button 
                    onClick={() => onPayment(event.id)}
                    className="w-full"
                  >
                    <DollarSign className="w-4 h-4 mr-2" />
                    Pay ${event.price?.toFixed(2)} with Stripe
                  </Button>
                </div>
              )}

              {hasPaid && (
                <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-4">
                  <p className="text-green-700 dark:text-green-300">
                    ✓ Payment completed! You're all set for this event.
                  </p>
                </div>
              )}

              {!event.isPro && (
                <Button
                  variant={isAttending ? "secondary" : "default"}
                  onClick={() => onAttend(event.id)}
                  className="w-full"
                  size="lg"
                >
                  <Users className="w-4 h-4 mr-2" />
                  {isAttending ? 'Cancel Attendance' : 'Attend this event'}
                </Button>
              )}

              {event.isPro && hasPaid && (
                <Button
                  variant={isAttending ? "secondary" : "default"}
                  onClick={() => onAttend(event.id)}
                  className="w-full"
                  size="lg"
                >
                  <Users className="w-4 h-4 mr-2" />
                  {isAttending ? 'Cancel Attendance' : 'Attend this event'}
                </Button>
              )}

              <Separator />

              {/* Comments Section */}
              <div>
                <h4 className="mb-3 flex items-center gap-2">
                  <MessageCircle className="w-5 h-5" />
                  Comments ({event.comments.length})
                </h4>

                {/* Add Comment Form */}
                <form onSubmit={handleCommentSubmit} className="mb-4">
                  <div className="flex gap-2">
                    <Avatar className="w-8 h-8">
                      <AvatarImage src={currentUser.avatar} />
                      <AvatarFallback>{currentUser.name[0]}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1 flex gap-2">
                      <Input
                        placeholder="Add a comment..."
                        value={commentText}
                        onChange={(e) => setCommentText(e.target.value)}
                      />
                      <Button type="submit" size="icon">
                        <Send className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </form>

                {/* Comments List */}
                <div className="space-y-4">
                  {event.comments.length === 0 ? (
                    <p className="text-muted-foreground text-center py-4">
                      No comments yet. Be the first to comment!
                    </p>
                  ) : (
                    event.comments.map((comment) => {
                      const commentUser = getUserById(comment.userId);
                      return (
                        <div key={comment.id} className="flex gap-3">
                          <Avatar 
                            className="w-8 h-8 cursor-pointer" 
                            onClick={() => onAttendeeClick(comment.userId)}
                          >
                            <AvatarImage src={commentUser?.avatar} />
                            <AvatarFallback>{commentUser?.name[0]}</AvatarFallback>
                          </Avatar>
                          <div className="flex-1">
                            <div className="bg-muted rounded-lg p-3">
                              <p 
                                className="cursor-pointer hover:underline"
                                onClick={() => onAttendeeClick(comment.userId)}
                              >
                                {commentUser?.name}
                              </p>
                              <p className="text-muted-foreground mt-1">
                                {comment.message}
                              </p>
                            </div>
                            <p className="text-xs text-muted-foreground mt-1 ml-3">
                              {new Date(comment.timestamp).toLocaleDateString('en-US', {
                                month: 'short',
                                day: 'numeric',
                                hour: '2-digit',
                                minute: '2-digit'
                              })}
                            </p>
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>
              </div>
            </div>
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}