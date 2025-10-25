import { Payment, PaymentStatus } from '../types';
import { processTransaction, checkPaymentStatus } from '../../shared/utils/crypto';

export const initiatePayment = async (payment: Payment): Promise<string> => {
    try {
        const transactionId = await processTransaction(payment);
        return transactionId;
    } catch (error) {
        throw new Error(`Payment initiation failed: ${error.message}`);
    }
};

export const verifyPayment = async (transactionId: string): Promise<PaymentStatus> => {
    try {
        const status = await checkPaymentStatus(transactionId);
        return status;
    } catch (error) {
        throw new Error(`Payment verification failed: ${error.message}`);
    }
};