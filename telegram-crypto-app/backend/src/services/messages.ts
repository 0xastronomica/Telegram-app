export interface Message {
    id: string;
    senderId: string;
    receiverId: string;
    content: string;
    timestamp: Date;
}

export class MessageService {
    private messages: Message[] = [];

    sendMessage(senderId: string, receiverId: string, content: string): Message {
        const message: Message = {
            id: this.generateId(),
            senderId,
            receiverId,
            content,
            timestamp: new Date(),
        };
        this.messages.push(message);
        return message;
    }

    receiveMessages(userId: string): Message[] {
        return this.messages.filter(
            message => message.receiverId === userId || message.senderId === userId
        );
    }

    private generateId(): string {
        return Math.random().toString(36).substr(2, 9);
    }
}