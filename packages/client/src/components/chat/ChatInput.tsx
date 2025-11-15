import { type KeyboardEvent } from 'react';
import { useForm } from 'react-hook-form';
import { FaArrowUp } from 'react-icons/fa';
import { Button } from '../ui/button';

export interface ChatFormeData {
    prompt: string;
}

type Props = {
    onSubmit: (data: ChatFormeData) => void;
};

const ChatInput = ({ onSubmit }: Props) => {
    const { register, handleSubmit, reset, formState } =
        useForm<ChatFormeData>();

    const submit = handleSubmit((data) => {
        console.log('i am from handleSubmit', data);
        reset({ prompt: '' });
        onSubmit(data);
    });

    const handleOnKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
        // Submit on Enter, but allow new lines with Shift+Enter
        if (event.key === 'Enter' && !event.shiftKey) {
            event.preventDefault(); // Prevent adding a new line
            submit(); // Manually trigger the form submission
        }
    };
    return (
        <form
            onSubmit={submit}
            className="flex flex-col gap-2 items-end border-2  rounded-3xl p-4  "
        >
            <textarea
                onKeyDown={handleOnKeyDown}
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
    );
};

export default ChatInput;
