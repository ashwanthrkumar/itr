import React, { useEffect, useState, useContext, useRef } from 'react';
import { AuthContext } from '@/App';
import { useNavigate, useParams } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { ArrowLeft, Send, Paperclip } from 'lucide-react';
import axios from 'axios';
import dayjs from 'dayjs';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const ChatPage = () => {
  const { user, sessionToken } = useContext(AuthContext);
  const navigate = useNavigate();
  const { userId } = useParams();
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const messagesEndRef = useRef(null);

  useEffect(() => {
    fetchMessages();
    const interval = setInterval(fetchMessages, 3000);
    return () => clearInterval(interval);
  }, [userId]);

  const fetchMessages = async () => {
    try {
      const response = await axios.get(`${API}/chat/messages/${userId}`, {
        headers: { Authorization: `Bearer ${sessionToken}` }
      });
      setMessages(response.data);
      scrollToBottom();
    } catch (error) {
      console.error('Failed to fetch messages:', error);
    }
  };

  const sendMessage = async () => {
    if (!newMessage.trim()) return;

    try {
      await axios.post(
        `${API}/chat/send`,
        {
          receiver_id: userId,
          message: newMessage,
          attachments: []
        },
        {
          headers: { Authorization: `Bearer ${sessionToken}` }
        }
      );
      setNewMessage('');
      fetchMessages();
    } catch (error) {
      console.error('Failed to send message:', error);
    }
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[hsl(var(--brand-surface))] flex flex-col">
      <header className="bg-white border-b border-gray-200">
        <div className="mx-auto px-4 sm:px-6 lg:px-8 max-w-[1200px] py-4 flex items-center gap-4">
          <Button variant="ghost" onClick={() => navigate('/dashboard')} data-testid="back-btn">
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div>
            <h1 className="text-lg font-semibold">Chat with Accountant</h1>
            <p className="text-sm text-gray-600">ID: {userId}</p>
          </div>
        </div>
      </header>

      <main className="flex-1 mx-auto px-4 sm:px-6 lg:px-8 max-w-[1200px] py-8 flex flex-col">
        <Card className="flex-1 p-6 bg-white rounded-[16px] flex flex-col">
          {/* Messages */}
          <div className="flex-1 overflow-y-auto mb-4 space-y-4">
            {messages.length > 0 ? (
              messages.map((msg, idx) => {
                const isMe = msg.sender_id === user?.id;
                return (
                  <div
                    key={idx}
                    className={`flex gap-2 items-end ${isMe ? 'flex-row-reverse' : 'flex-row'}`}
                    data-testid="chat-message"
                  >
                    <div
                      className={`max-w-[70%] rounded-2xl px-4 py-2 ${
                        isMe
                          ? 'bg-[hsl(var(--brand-primary))] text-white'
                          : 'bg-white border border-[hsl(var(--brand-muted))]'
                      }`}
                    >
                      <p className="text-sm">{msg.message}</p>
                    </div>
                    <span className="text-xs text-gray-400">
                      {dayjs(msg.created_at).format('HH:mm')}
                    </span>
                  </div>
                );
              })
            ) : (
              <div className="text-center text-gray-500 py-8">
                <p>No messages yet. Start the conversation!</p>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="flex gap-2">
            <Button variant="outline" size="icon" data-testid="attach-file-btn">
              <Paperclip className="h-4 w-4" />
            </Button>
            <Input
              type="text"
              placeholder="Type your message..."
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
              className="flex-1"
              data-testid="chat-input"
            />
            <Button
              className="bg-[hsl(var(--brand-primary))] hover:bg-[#1B6DAE] text-white"
              onClick={sendMessage}
              data-testid="send-message-button"
            >
              <Send className="h-4 w-4" />
            </Button>
          </div>
        </Card>
      </main>
    </div>
  );
};

export default ChatPage;
