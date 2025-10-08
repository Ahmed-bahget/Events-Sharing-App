import { useState, useEffect, useRef } from 'react';
import { Send, Search } from 'lucide-react';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from './ui/sheet';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { ScrollArea } from './ui/scroll-area';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { User, ChatMessage } from '../data/mockData';

interface ChatDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  currentUser: User;
  friends: User[];
  messages: ChatMessage[];
  onSendMessage: (receiverId: string, message: string) => void;
}

export function ChatDrawer({ 
  isOpen, 
  onClose, 
  currentUser, 
  friends, 
  messages, 
  onSendMessage 
}: ChatDrawerProps) {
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
    <Sheet open={isOpen} onOpenChange={onClose}>
      <SheetContent className="w-full sm:max-w-2xl p-0">
        <div className="flex h-full">
          {/* Friends List */}
          <div className="w-80 border-r flex flex-col">
            <SheetHeader className="p-4 border-b">
              <SheetTitle>Messages</SheetTitle>
              <div className="relative mt-2">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search friends..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9"
                />
              </div>
            </SheetHeader>
            <ScrollArea className="flex-1">
              <div className="p-2">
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
                          <p className="text-muted-foreground truncate text-sm">
                            {lastMsg.senderId === currentUser.id ? 'You: ' : ''}
                            {lastMsg.message}
                          </p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </ScrollArea>
          </div>

          {/* Chat Area */}
          <div className="flex-1 flex flex-col">
            {selectedFriend ? (
              <>
                <div className="p-4 border-b">
                  <div className="flex items-center gap-3">
                    <Avatar>
                      <AvatarImage src={selectedFriend.avatar} />
                      <AvatarFallback>{selectedFriend.name[0]}</AvatarFallback>
                    </Avatar>
                    <div>
                      <h3>{selectedFriend.name}</h3>
                      <p className="text-sm text-muted-foreground">{selectedFriend.email}</p>
                    </div>
                  </div>
                </div>
                <ScrollArea className="flex-1 p-4">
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
                            <p className={`mt-1 text-xs ${isCurrentUser ? 'text-primary-foreground/70' : 'text-muted-foreground'}`}>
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
                <div className="border-t p-4">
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
                </div>
              </>
            ) : (
              <div className="h-full flex items-center justify-center text-muted-foreground">
                <p>Select a friend to start chatting</p>
              </div>
            )}
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
