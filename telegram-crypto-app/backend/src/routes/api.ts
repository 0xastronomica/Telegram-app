import { Router } from 'express';
import MessagesController from '../controllers/messages';
import AuthService from '../services/auth';
import PaymentsService from '../services/payments';

const router = Router();
const messagesController = new MessagesController();

// API routes
router.post('/messages', messagesController.sendMessage);
router.get('/messages/:id', messagesController.getMessage);
router.post('/login', AuthService.login);
router.post('/register', AuthService.register);
router.post('/payments', PaymentsService.processPayment);
router.get('/payments/:id', PaymentsService.checkPaymentStatus);

export default function setRoutes(app) {
    app.use('/api', router);
}