import { useState, useEffect, useRef } from 'react';
import { Send, Search } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { ScrollArea } from './ui/scroll-area';
import { Badge } from './ui/badge';
import { User, ChatMessage } from '../data/mockData';

interface ChatPanelProps {
  currentUser: User;
  friends: User[];
  messages: ChatMessage[];
  onSendMessage: (receiverId: string, message: string) => void;
}

export function ChatPanel({ currentUser, friends, messages, onSendMessage }: ChatPanelProps) {
  const [selectedFriend, setSelectedFriend] = useState<User | null>(null);
  const [messageText, setMessageText] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [selectedFriend, messages]);

  const getConversation = (friendId: string) => {
    return messages.filter(
      msg =>
        (msg.senderId === currentUser.id && msg.receiverId === friendId) ||
        (msg.senderId === friendId && msg.receiverId === currentUser.id)
    ).sort((a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime());
  };

  const getUnreadCount = (friendId: string) => {
    return messages.filter(
      msg => msg.senderId === friendId && msg.receiverId === currentUser.id && !msg.read
    ).length;
  };

  const getLastMessage = (friendId: string) => {
    const conversation = getConversation(friendId);
    return conversation[conversation.length - 1];
  };

  const handleSendMessage = () => {
    if (messageText.trim() && selectedFriend) {
      onSendMessage(selectedFriend.id, messageText);
      setMessageText('');
    }
  };

  const filteredFriends = friends.filter(friend =>
    friend.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 h-[calc(100vh-200px)]">
      <Card className="md:col-span-1">
        <CardHeader>
          <CardTitle>Messages</CardTitle>
          <div className="relative mt-2">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search friends..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9"
            />
          </div>
        </CardHeader>
        <ScrollArea className="h-[calc(100vh-340px)]">
          <CardContent className="p-2">
            {filteredFriends.map((friend) => {
              const unreadCount = getUnreadCount(friend.id);
              const lastMsg = getLastMessage(friend.id);
              
              return (
                <div
                  key={friend.id}
                  onClick={() => setSelectedFriend(friend)}
                  className={`flex items-center gap-3 p-3 rounded-lg cursor-pointer transition-colors ${
                    selectedFriend?.id === friend.id
                      ? 'bg-accent'
                      : 'hover:bg-accent/50'
                  }`}
                >
                  <Avatar>
                    <AvatarImage src={friend.avatar} />
                    <AvatarFallback>{friend.name[0]}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <span>{friend.name}</span>
                      {unreadCount > 0 && (
                        <Badge variant="destructive" className="ml-2">
                          {unreadCount}
                        </Badge>
                      )}
                    </div>
                    {lastMsg && (
                      <p className="text-muted-foreground truncate">
                        {lastMsg.senderId === currentUser.id ? 'You: ' : ''}
                        {lastMsg.message}
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </CardContent>
        </ScrollArea>
      </Card>

      <Card className="md:col-span-2">
        {selectedFriend ? (
          <>
            <CardHeader className="border-b">
              <div className="flex items-center gap-3">
                <Avatar>
                  <AvatarImage src={selectedFriend.avatar} />
                  <AvatarFallback>{selectedFriend.name[0]}</AvatarFallback>
                </Avatar>
                <CardTitle>{selectedFriend.name}</CardTitle>
              </div>
            </CardHeader>
            <ScrollArea className="h-[calc(100vh-420px)] p-4">
              <div className="space-y-4">
                {getConversation(selectedFriend.id).map((msg) => {
                  const isCurrentUser = msg.senderId === currentUser.id;
                  return (
                    <div
                      key={msg.id}
                      className={`flex ${isCurrentUser ? 'justify-end' : 'justify-start'}`}
                    >
                      <div
                        className={`max-w-[70%] rounded-lg px-4 py-2 ${
                          isCurrentUser
                            ? 'bg-primary text-primary-foreground'
                            : 'bg-muted'
                        }`}
                      >
                        <p>{msg.message}</p>
                        <p className={`mt-1 ${isCurrentUser ? 'text-primary-foreground/70' : 'text-muted-foreground'}`}>
                          {new Date(msg.timestamp).toLocaleTimeString('en-US', {
                            hour: '2-digit',
                            minute: '2-digit'
                          })}
                        </p>
                      </div>
                    </div>
                  );
                })}
                <div ref={messagesEndRef} />
              </div>
            </ScrollArea>
            <CardContent className="border-t p-4">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSendMessage();
                }}
                className="flex gap-2"
              >
                <Input
                  placeholder="Type a message..."
                  value={messageText}
                  onChange={(e) => setMessageText(e.target.value)}
                />
                <Button type="submit" size="icon">
                  <Send className="w-4 h-4" />
                </Button>
              </form>
            </CardContent>
          </>
        ) : (
          <div className="h-full flex items-center justify-center text-muted-foreground">
            <p>Select a friend to start chatting</p>
          </div>
        )}
      </Card>
    </div>
  );
}
