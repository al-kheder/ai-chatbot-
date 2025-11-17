import { useEffect, useRef } from 'react';
import ReactMarkdown from 'react-markdown';

export type Messages = {
    content: string;
    role: 'user' | 'bot';
};
type Props = {
    messages: Messages[];
};

const ChatMessages = ({ messages }: Props) => {
    const messagesContainerRef = useRef<HTMLElement | null>(null);

    useEffect(() => {
        const container = messagesContainerRef.current;
        if (container) {
            // Scroll to the bottom of the container
            container.scrollTop = container.scrollHeight;
        }
    }, [messages]);

    const onCopyMessage = (e: React.ClipboardEvent<HTMLParagraphElement>) => {
        const selection = window.getSelection()?.toString().trim();
        if (selection && selection.length > 0) {
            e.preventDefault();
            e.clipboardData.setData('text/plain', selection);
        }
    };

    return (
        <div className="flex flex-col">
            {messages.map((msg, index) => (
                <div
                    key={index}
                    onCopy={onCopyMessage}
                    className={`px-3 py-1 my-2 max-w-md rounded-lg ${
                        msg.role === 'user'
                            ? 'bg-blue-500 self-end text-white'
                            : 'bg-gray-200 self-start'
                    }`}
                >
                    <ReactMarkdown>{msg.content}</ReactMarkdown>
                </div>
            ))}
        </div>
    );
};

export default ChatMessages;
