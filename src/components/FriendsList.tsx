import { useState } from "react";
import { UserPlus, MessageCircle, Search } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Input } from "./ui/input";
import { User } from "../data/mockData";


export interface FriendsListProps {
  users: User[];
  friends: User[];
  outgoingRequests: User[];
  incomingRequests: User[];
  onMessageClick: (friendId: string) => void;
  onAddFriend: (user: User) => void;
}

export function FriendsList({
  users,
  friends,
  outgoingRequests,
  incomingRequests,
  onMessageClick,
  onAddFriend,
}: FriendsListProps) {
  const [search, setSearch] = useState("");

  // Filter suggested users (not friends or pending)
  const suggestedUsers = users.filter(
    (u) =>
      !friends.some((f) => f.id === u.id) &&
      !outgoingRequests.some((r) => r.id === u.id) &&
      !incomingRequests.some((r) => r.id === u.id)
  );

  const filteredSuggestions = suggestedUsers.filter((u) =>
    u.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* --- Friends --- */}
      <Card>
        <CardHeader>
          <CardTitle>Friends ({friends.length})</CardTitle>
        </CardHeader>
        <CardContent>
          {friends.length > 0 ? (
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
                      <p className="font-medium">{friend.name}</p>
                      <p className="text-muted-foreground text-sm">{friend.email}</p>
                    </div>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => onMessageClick(friend.id)}
                  >
                    <MessageCircle className="w-4 h-4 mr-2" />
                    Message
                  </Button>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-center text-muted-foreground py-8">
              No friends yet. Start connecting!
            </p>
          )}
        </CardContent>
      </Card>

      {/* --- Pending Requests --- */}
      {outgoingRequests.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Pending Requests ({outgoingRequests.length})</CardTitle>
          </CardHeader>
          <CardContent>
            {outgoingRequests.map((user) => (
              <div
                key={user.id}
                className="flex items-center justify-between p-3 rounded-lg hover:bg-accent transition-colors"
              >
                <div className="flex items-center gap-3">
                  <Avatar>
                    <AvatarImage src={user.avatar} />
                    <AvatarFallback>{user.name[0]}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-medium">{user.name}</p>
                    <p className="text-muted-foreground text-sm">{user.email}</p>
                  </div>
                </div>
                <Badge variant="outline">Request Sent</Badge>
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      {/* --- Friend Suggestions --- */}
      <Card className="bg-muted/50">
        <CardHeader>
          <CardTitle>Find Friends</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="relative mb-4">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search users..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10"
            />
          </div>

          <div className="space-y-3">
            {filteredSuggestions.length > 0 ? (
              filteredSuggestions.map((user) => (
                <div
                  key={user.id}
                  className="flex items-center justify-between p-3 rounded-lg hover:bg-accent transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <Avatar>
                      <AvatarImage src={user.avatar} />
                      <AvatarFallback>{user.name[0]}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium">{user.name}</p>
                      <p className="text-muted-foreground text-sm">{user.email}</p>
                    </div>
                  </div>
                  <Button size="sm" onClick={() => onAddFriend(user)}>
                    <UserPlus className="w-4 h-4 mr-2" />
                    Add Friend
                  </Button>
                </div>
              ))
            ) : (
              <p className="text-center text-muted-foreground py-6">No users found</p>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
