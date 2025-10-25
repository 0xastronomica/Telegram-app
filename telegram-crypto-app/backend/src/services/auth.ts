import { User } from '../types';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

const users: User[] = []; // In-memory user storage for demonstration purposes

export const register = async (username: string, password: string): Promise<string> => {
    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser: User = { username, password: hashedPassword };
    users.push(newUser);
    return 'User registered successfully';
};

export const login = async (username: string, password: string): Promise<string> => {
    const user = users.find(user => user.username === username);
    if (!user) {
        throw new Error('User not found');
    }
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
        throw new Error('Invalid password');
    }
    const token = jwt.sign({ username: user.username }, 'your_jwt_secret', { expiresIn: '1h' });
    return token;
};