import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, TextInput, Button } from 'react-native';
import { MessageBubble } from '../components/MessageBubble';
import { fetchMessages, sendMessage } from '../services/messages';

const ChatScreen = () => {
    const [messages, setMessages] = useState([]);
    const [newMessage, setNewMessage] = useState('');

    useEffect(() => {
        const loadMessages = async () => {
            const fetchedMessages = await fetchMessages();
            setMessages(fetchedMessages);
        };

        loadMessages();
    }, []);

    const handleSendMessage = async () => {
        if (newMessage.trim()) {
            const message = await sendMessage(newMessage);
            setMessages(prevMessages => [...prevMessages, message]);
            setNewMessage('');
        }
    };

    return (
        <View style={{ flex: 1, padding: 10 }}>
            <FlatList
                data={messages}
                renderItem={({ item }) => <MessageBubble message={item} />}
                keyExtractor={item => item.id}
                inverted
            />
            <TextInput
                value={newMessage}
                onChangeText={setNewMessage}
                placeholder="Type a message..."
                style={{ borderWidth: 1, borderColor: '#ccc', padding: 10, marginBottom: 10 }}
            />
            <Button title="Send" onPress={handleSendMessage} />
        </View>
    );
};

export default ChatScreen;