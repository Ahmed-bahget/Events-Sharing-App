import { UserPlus, UserCheck, MessageCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { User } from '../data/mockData';

interface FriendsListProps {
  friends: User[];
  pendingFriends: User[];
  onMessageClick: (friendId: string) => void;
}

export function FriendsList({ friends, pendingFriends, onMessageClick }: FriendsListProps) {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Friends ({friends.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {friends.map((friend) => (
              <div
                key={friend.id}
                className="flex items-center justify-between p-3 rounded-lg hover:bg-accent transition-colors"
              >
                <div className="flex items-center gap-3">
                  <Avatar>
                    <AvatarImage src={friend.avatar} />
                    <AvatarFallback>{friend.name[0]}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p>{friend.name}</p>
                    <p className="text-muted-foreground">{friend.email}</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => onMessageClick(friend.id)}
                  >
                    <MessageCircle className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            ))}
            {friends.length === 0 && (
              <p className="text-center text-muted-foreground py-8">
                No friends yet. Start connecting with people!
              </p>
            )}
          </div>
        </CardContent>
      </Card>

      {pendingFriends.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Pending Requests ({pendingFriends.length})</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {pendingFriends.map((friend) => (
                <div
                  key={friend.id}
                  className="flex items-center justify-between p-3 rounded-lg hover:bg-accent transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <Avatar>
                      <AvatarImage src={friend.avatar} />
                      <AvatarFallback>{friend.name[0]}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p>{friend.name}</p>
                      <p className="text-muted-foreground">{friend.email}</p>
                    </div>
                  </div>
                  <Badge variant="outline">Pending</Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      <Card className="bg-muted/50">
        <CardContent className="pt-6">
          <div className="text-center">
            <UserPlus className="w-12 h-12 mx-auto mb-3 text-muted-foreground" />
            <h4 className="mb-2">Add More Friends</h4>
            <p className="text-muted-foreground mb-4">
              Connect with people to share events and chat
            </p>
            <Button>
              <UserPlus className="w-4 h-4 mr-2" />
              Find Friends
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
