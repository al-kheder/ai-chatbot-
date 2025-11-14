import axios from 'axios';
import { useEffect, useRef, useState, type KeyboardEvent } from 'react';

import ReactMarkdown from 'react-markdown';
import { useForm } from 'react-hook-form';
import { FaArrowUp } from 'react-icons/fa';
import { Button } from './ui/button';

interface FormeData {
    prompt: string;
}

type ChatResponse = {
    message: string;
};

type Messages = {
    content: string;
    role: 'user' | 'bot';
};

const ChatBot = () => {
    const [messages, setMessages] = useState<Messages[]>([]);
    const [isBotTyping, setIsBotTyping] = useState(false);
    const [error, setError] = useState('');
    const conversationId = useRef(crypto.randomUUID());
    const messagesContainerRef = useRef<HTMLElement | null>(null);
    const textareaRef = useRef<HTMLTextAreaElement | null>(null);
    const { register, handleSubmit, reset, formState } = useForm<FormeData>();

    useEffect(() => {
        const container = messagesContainerRef.current;
        if (container) {
            // Scroll to the bottom of the container
            container.scrollTop = container.scrollHeight;
        }
    }, [messages]);

    useEffect(() => {
        if (!isBotTyping && textareaRef.current) {
            textareaRef.current.focus();
        }
    }, [isBotTyping]);

    const onSubmit = async ({ prompt }: FormeData) => {
        try {
            //Potential issue: If multiple updates happen quickly, you might get stale data:
            //setMessages([...messages, prompt]);
            //Guarantees: Each update builds upon the previous one:
            setMessages((prev) => [...prev, { content: prompt, role: 'user' }]);
            setIsBotTyping(true);
            console.log(prompt);
            setError('');
            reset({ prompt: '' });
            const { data } = await axios.post<ChatResponse>('/api/chat', {
                prompt,
                conversationId: conversationId.current,
            });
            console.log(data);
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

    const onKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
        // Submit on Enter, but allow new lines with Shift+Enter
        if (event.key === 'Enter' && !event.shiftKey) {
            event.preventDefault(); // Prevent adding a new line
            handleSubmit(onSubmit)(); // Manually trigger the form submission
        }
    };

    const onCopyMessage = (e: React.ClipboardEvent<HTMLParagraphElement>) => {
        const selection = window.getSelection()?.toString().trim();
        if (selection && selection.length > 0) {
            e.preventDefault();
            e.clipboardData.setData('text/plain', selection);
        }
    };

    return (
        <div>
            <div
                ref={messagesContainerRef}
                className="flex flex-col h-[50vh] overflow-y-auto border-2 rounded-3xl p-4 mb-4"
            >
                {messages.map((msg, index) => (
                    <div
                        key={index}
                        onCopy={onCopyMessage}
                        className={`px-3 py-1 my-2 rounded-lg ${
                            msg.role === 'user'
                                ? 'bg-blue-500 self-end text-white'
                                : 'bg-gray-200 self-start'
                        }`}
                    >
                        <ReactMarkdown>{msg.content}</ReactMarkdown>
                    </div>
                ))}
                {isBotTyping && (
                    <div className="flex self-start gap-1.5 px-3 py-1 my-2 rounded-lg bg-gray-200">
                        <div className="w-2 h-2 rounded-full bg-gray-800 animate-pulse"></div>
                        <div className="w-2 h-2 rounded-full bg-gray-800 animate-pulse [animation-delay:0.2s]"></div>
                        <div className="w-2 h-2 rounded-full bg-gray-800 animate-pulse [animation-delay:0.4s]"></div>
                    </div>
                )}
                {error && <div className="text-red-500 mt-2">{error}</div>}
            </div>
            <form
                onSubmit={handleSubmit(onSubmit)}
                className="flex flex-col gap-2 items-end border-2  rounded-3xl p-4  "
            >
                <textarea
                    onKeyDown={onKeyDown}
                    className="w-full border-0 focus:outline-0 resize-none"
                    placeholder="Ask anything"
                    autoFocus
                    maxLength={1000}
                    {...register('prompt', {
                        required: true,
                        validate: (value) => value.trim().length > 0,
                    })}
                />
                <Button
                    disabled={!formState.isValid}
                    className="rounded-full w-9 h-9"
                >
                    <FaArrowUp />
                </Button>
            </form>
        </div>
    );
};

export default ChatBot;
