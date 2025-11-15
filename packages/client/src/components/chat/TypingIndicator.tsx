const TypingIndicator = () => {
    return (
        <div className="flex self-start gap-1.5 px-3 py-1 my-2 rounded-lg bg-gray-200">
            <Dots />
            <Dots className="[animation-delay:0.2s]" />
            <Dots className="[animation-delay:0.4s]" />
        </div>
    );
};

type DotsProps = {
    className?: string;
};
const Dots = ({ className }: DotsProps) => (
    <div
        className={`w-2 h-2 bg-gray-800 rounded-full animate-pulse ${className}`}
    ></div>
);

export default TypingIndicator;
