import axios from 'axios';
import { useEffect, useRef, useState } from 'react';

import type { Messages } from './chat/ChatMessages';
import ChatMessages from './chat/ChatMessages';
import TypingIndicator from './chat/TypingIndicator';
import ChatInput, { type ChatFormeData } from './chat/ChatInput';

type ChatResponse = {
    message: string;
};

const ChatBot = () => {
    const [messages, setMessages] = useState<Messages[]>([]);
    const [isBotTyping, setIsBotTyping] = useState(false);
    const [error, setError] = useState('');
    const conversationId = useRef(crypto.randomUUID());
    const textareaRef = useRef<HTMLTextAreaElement | null>(null);

    useEffect(() => {
        if (!isBotTyping && textareaRef.current) {
            textareaRef.current.focus();
        }
    }, [isBotTyping]);

    const onSubmit = async ({ prompt }: ChatFormeData) => {
        try {
            //Potential issue: If multiple updates happen quickly, you might get stale data:
            //setMessages([...messages, prompt]);
            //Guarantees: Each update builds upon the previous one:
            setMessages((prev) => [...prev, { content: prompt, role: 'user' }]);
            setIsBotTyping(true);
            setError('');
            const { data } = await axios.post<ChatResponse>('/api/chat', {
                prompt,
                conversationId: conversationId.current,
            });
            console.log('i am from handleSubmit in the parent ', data);
            setMessages((prev) => [
                ...prev,
                { content: data.message, role: 'bot' },
            ]);
            setIsBotTyping(false);
        } catch (error) {
            console.error(error);
            setError('Something went wrong. Please try again later.');
        } finally {
            setIsBotTyping(false);
        }
    };

    return (
        <div>
            <div className="flex flex-col h-[50vh] overflow-y-auto border-2 rounded-3xl p-4 mb-4">
                <ChatMessages messages={messages} />
                {isBotTyping && <TypingIndicator />}
                {error && <div className="text-red-500 mt-2">{error}</div>}
            </div>
            <ChatInput onSubmit={onSubmit} />
        </div>
    );
};

export default ChatBot;
