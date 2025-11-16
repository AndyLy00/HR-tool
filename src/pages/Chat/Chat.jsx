import {useEffect, useRef, useState} from 'react';
import {useSelector} from "react-redux";
import Header from "../../components/Header/Header.jsx";

function ChatPage() {
    const chatBoxRef = useRef(null);
    const user = useSelector(state => state.user);

    const chatList = [
        {
            id: 1,
            name: 'Hollie Winder',
            profilePicture: 'https://randomuser.me/api/portraits/women/23.jpg',
            messages: [
                { id: 1, senderId: '1', sender: 'You', text: 'Hi Hollie, thank you for applying for the Frontend Developer position.', timestamp: new Date().toLocaleTimeString(), profilePicture: user.avatar },
                { id: 2, senderId: '2', sender: 'Hollie Winder', text: 'Hello! Thank you for considering my application.', timestamp: new Date(new Date().getTime() + 1000).toLocaleTimeString(), profilePicture: 'https://randomuser.me/api/portraits/women/23.jpg' },
                { id: 3, senderId: '1', sender: 'You', text: 'Could you please confirm your availability for a technical interview this week?', timestamp: new Date(new Date().getTime() + 2000).toLocaleTimeString(), profilePicture: user.avatar },
                { id: 4, senderId: '2', sender: 'Hollie Winder', text: 'Sure, I am available on Wednesday or Friday afternoon.', timestamp: new Date(new Date().getTime() + 3000).toLocaleTimeString(), profilePicture: 'https://randomuser.me/api/portraits/women/23.jpg' },
                { id: 5, senderId: '1', sender: 'You', text: 'Great! Let’s schedule it for Friday at 2 PM.', timestamp: new Date(new Date().getTime() + 4000).toLocaleTimeString(), profilePicture: user.avatar },
                { id: 6, senderId: '2', sender: 'Hollie Winder', text: 'That works perfectly, thank you!', timestamp: new Date(new Date().getTime() + 5000).toLocaleTimeString(), profilePicture: 'https://randomuser.me/api/portraits/women/23.jpg' },
                { id: 7, senderId: '1', sender: 'You', text: 'Please prepare for some technical questions on React and system design.', timestamp: new Date(new Date().getTime() + 6000).toLocaleTimeString(), profilePicture: user.avatar }
            ]
        },
        {
            id: 2,
            name: 'Lucas Gray',
            profilePicture: 'https://randomuser.me/api/portraits/men/32.jpg',
            messages: [
                { id: 1, senderId: '1', sender: 'You', text: 'Hi Lucas, are you available for a quick chat?', timestamp: new Date().toLocaleTimeString(), profilePicture: user.avatar },
                { id: 2, senderId: '2', sender: 'Lucas Gray', text: 'Yes, I am free now.', timestamp: new Date(new Date().getTime() + 1000).toLocaleTimeString(), profilePicture: 'https://randomuser.me/api/portraits/men/32.jpg' }
            ]
        }
    ];

    const [selectedChatId, setSelectedChatId] = useState(1);
    const selectedChat = chatList.find(chat => chat.id === selectedChatId);

    const [messages, setMessages] = useState(selectedChat.messages);
    const [newMessage, setNewMessage] = useState('');

    const handleChatSelection = (chatId) => {
        setSelectedChatId(chatId);
        setMessages(chatList.find(chat => chat.id === chatId).messages);
    };

    const handleSend = () => {
        if (newMessage.trim() === '') return;

        const newMsg = {
            id: messages.length + 1,
            senderId: '1',
            sender: 'You',
            text: newMessage,
            timestamp: new Date().toLocaleTimeString(),
            profilePicture: user.avatar
        };

        const updatedMessages = [...messages, newMsg];
        setMessages(updatedMessages);

        // Simulate sending new message to chatList
        const chatIndex = chatList.findIndex(chat => chat.id === selectedChatId);
        chatList[chatIndex].messages = updatedMessages;

        setNewMessage('');
    };

    useEffect(() => {
        if (chatBoxRef.current) {
            chatBoxRef.current.scrollTop = chatBoxRef.current.scrollHeight;
        }
    }, [messages]);

    const random = Math.floor(Math.random() * 5) + 1;

    return (
        <div className="workspace">
            <Header/>
            <div style={{display: 'flex', flex: 1, gap: '20px', width: '100%'}}>
                <div style={{
                    width: '100%',
                    maxWidth: '450px',
                    minWidth: '250px',
                    overflowY: 'auto',
                }}
                     className='dashboard__element'
                >
                    {chatList.map(chat => (
                        <div
                            key={chat.id}
                            onClick={() => handleChatSelection(chat.id)}
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                padding: '10px',
                                cursor: 'pointer',
                                borderRadius: '8px',
                                backgroundColor: selectedChatId === chat.id ? '' : 'transparent',
                                marginBottom: '8px'
                            }}
                            className={selectedChatId === chat.id ? `bg-random-${random}` : ''}
                        >
                            <img
                                src={chat.profilePicture}
                                alt={chat.name}
                                style={{
                                    width: '40px',
                                    height: '40px',
                                    borderRadius: '50%',
                                    marginRight: '10px',
                                    objectFit: 'cover'
                                }}
                            />
                            <div style={{fontSize: '16px', fontWeight: 'bold'}}>{chat.name}</div>
                        </div>
                    ))}
                </div>

                <div className="dashboard__element chat"
                     style={{height: '100%', width: '100%', minWidth: '700px', maxWidth: '100%', display: 'flex', flexDirection: 'column'}}>
                    <div
                        ref={chatBoxRef}
                        style={{
                            border: '1px solid #ddd',
                            padding: '15px',
                            overflowY: 'auto',
                            backgroundColor: '#f9f9f9',
                            borderRadius: '8px',
                            marginBottom: '15px',
                            height: '100%',
                        }}
                    >
                        {messages.map((msg) => (
                            <div
                                key={msg.id}
                                style={{
                                    display: 'flex',
                                    flexDirection: msg.senderId === '1' ? 'row-reverse' : 'row',
                                    alignItems: 'flex-start',
                                    marginBottom: '12px'
                                }}
                            >
                                <img
                                    src={msg.profilePicture}
                                    alt="profile"
                                    style={{
                                        width: '40px',
                                        height: '40px',
                                        borderRadius: '50%',
                                        margin: msg.senderId === '1' ? '0 0 0 10px' : '0 10px 0 0',
                                        objectFit: 'cover'
                                    }}
                                />
                                <div style={{maxWidth: '70%'}}>
                                    <div style={{fontSize: '14px', color: '#555', marginBottom: '4px'}}>
                                        {msg.sender} <span
                                        style={{fontSize: '12px', color: 'gray'}}>{msg.timestamp}</span>
                                    </div>
                                    <div
                                        style={{
                                            backgroundColor: msg.senderId === '1' ? '' : '#FFFFFF',
                                            padding: '10px 15px',
                                            borderRadius: '15px',
                                            boxShadow: '0 1px 2px rgba(0,0,0,0.1)',
                                            textAlign: 'left'
                                        }}
                                        className={msg.senderId === '2' ? '' : `bg-random-${random}`}
                                    >
                                        {msg.text}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div style={{display: 'flex'}}>
                        <input
                            type="text"
                            placeholder="Type a message..."
                            value={newMessage}
                            onChange={(e) => setNewMessage(e.target.value)}
                            style={{flex: 1, padding: '12px', borderRadius: '5px', border: '1px solid #ccc'}}
                        />
                        <button onClick={handleSend} style={{
                            padding: '12px 20px',
                            marginLeft: '10px',
                            border: 'none',
                            borderRadius: '5px'
                        }}
                                className="hirringApplications__share">
                            Send
                        </button>
                    </div>
                </div>
            </div>
        </div>
            );
            }

            export default ChatPage;
