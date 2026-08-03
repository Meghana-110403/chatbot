export function HistoryToggle({ open, onClick }) {
    return (
        <button
            className={open ? 'history-toggle history-toggle-active' : 'history-toggle'}
            onClick={onClick}
            aria-label={open ? 'Hide chat history' : 'Show chat history'}
            aria-pressed={open}
            title="Chat history"
        >
            <svg
                viewBox="0 0 24 24"
                width="18"
                height="18"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
            >
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
        </button>
    );
}