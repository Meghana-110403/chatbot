export function HistoryPanel({ history, activeId, onSelect, onNewChat }) {
    return (
        <aside className="history-panel">
            <div className="history-panel-inner">
                <button className="history-new-chat" onClick={onNewChat}>
                    <span className="history-new-chat-icon">+</span>
                    New chat
                </button>
                <div className="history-list">
                    {history.length === 0 && (
                        <p className="history-empty">Your past conversations will show up here.</p>
                    )}
                    {history.map((entry) => (
                        <button
                            key={entry.id}
                            className={
                                entry.id === activeId
                                    ? 'history-item history-item-active'
                                    : 'history-item'
                            }
                            onClick={() => onSelect(entry.id)}
                            title={entry.title}
                        >
                            {entry.title}
                        </button>
                    ))}
                </div>
            </div>
        </aside>
    );
}