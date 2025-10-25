import React from 'react';

const Header: React.FC = () => {
    return (
        <header>
            <h1>Telegram Crypto App</h1>
            <nav>
                <ul>
                    <li><a href="/">Home</a></li>
                    <li><a href="/chat">Chat</a></li>
                    <li><a href="/wallet">Wallet</a></li>
                    <li><a href="/contacts">Contacts</a></li>
                </ul>
            </nav>
        </header>
    );
};

export default Header;