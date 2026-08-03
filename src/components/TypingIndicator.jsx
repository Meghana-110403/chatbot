export function TypingIndicator() {
    return (
        <div className="typing-indicator" aria-label="Chatbot is typing">
            <span className="typing-dot" />
            <span className="typing-dot" />
            <span className="typing-dot" />
        </div>
    );
}