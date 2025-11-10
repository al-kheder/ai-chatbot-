import { Button } from './ui/button';
import { FaArrowUp } from 'react-icons/fa';
import { useForm } from 'react-hook-form';

interface FormeData {
    prompt: string;
}

const ChatBot = () => {
    const { register, handleSubmit, reset, formState } = useForm<FormeData>();

    const onSubmit = (data: FormeData) => {
        console.log(data);
        reset();
    };

    const onKeyDown = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
        // Submit on Enter, but allow new lines with Shift+Enter
        if (event.key === 'Enter' && !event.shiftKey) {
            event.preventDefault(); // Prevent adding a new line
            handleSubmit(onSubmit)(); // Manually trigger the form submission
        }
    };
    return (
        <form
            onSubmit={handleSubmit(onSubmit)}
            className="flex flex-col gap-2 items-end border-2  rounded-3xl p-4  "
        >
            <textarea
                onKeyDown={onKeyDown}
                className="w-full border-0 focus:outline-0 resize-none"
                placeholder="Ask anything"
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

export default ChatBot;
