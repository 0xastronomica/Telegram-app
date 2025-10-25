import React from 'react';
import { View, Text, Button, TextInput, StyleSheet } from 'react-native';

const WalletScreen = () => {
    const [amount, setAmount] = React.useState('');
    const [address, setAddress] = React.useState('');

    const handleSend = () => {
        // Logic to handle sending cryptocurrency
        console.log(`Sending ${amount} to ${address}`);
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Cryptocurrency Wallet</Text>
            <TextInput
                style={styles.input}
                placeholder="Amount"
                value={amount}
                onChangeText={setAmount}
                keyboardType="numeric"
            />
            <TextInput
                style={styles.input}
                placeholder="Recipient Address"
                value={address}
                onChangeText={setAddress}
            />
            <Button title="Send" onPress={handleSend} />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        padding: 16,
    },
    title: {
        fontSize: 24,
        marginBottom: 20,
        textAlign: 'center',
    },
    input: {
        height: 40,
        borderColor: 'gray',
        borderWidth: 1,
        marginBottom: 12,
        paddingHorizontal: 10,
    },
});

export default WalletScreen;