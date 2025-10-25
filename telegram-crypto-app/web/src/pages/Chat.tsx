import React, { useEffect, useState } from 'react';
import { MessageBubble } from '../components/MessageBubble';
import { fetchMessages, sendMessage } from '../services/messages';
import { Message } from '../../shared/types';

const Chat: React.FC = () => {
    const [messages, setMessages] = useState<Message[]>([]);
    const [newMessage, setNewMessage] = useState<string>('');

    useEffect(() => {
        const loadMessages = async () => {
            const fetchedMessages = await fetchMessages();
            setMessages(fetchedMessages);
        };

        loadMessages();
    }, []);

    const handleSendMessage = async () => {
        if (newMessage.trim()) {
            const message: Message = {
                id: Date.now(), // Temporary ID generation
                content: newMessage,
                timestamp: new Date().toISOString(),
            };
            await sendMessage(message);
            setMessages([...messages, message]);
            setNewMessage('');
        }
    };

    return (
        <div className="chat-container">
            <div className="messages">
                {messages.map((msg) => (
                    <MessageBubble key={msg.id} message={msg} />
                ))}
            </div>
            <input
                type="text"
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                placeholder="Type a message..."
            />
            <button onClick={handleSendMessage}>Send</button>
        </div>
    );
};

export default Chat;