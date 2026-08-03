import { useState } from 'react'
import { ChatMessages } from './components/ChatMessages'
import { ChatInput } from './components/ChatInput'
import { ThemeToggle } from './components/ThemeToggle'
import { RefreshButton } from './components/RefreshButton'
import { HistoryToggle } from './components/HistoryToggle'
import { HistoryPanel } from './components/HistoryPanel'
import './App.css'

function buildTitle(messages){
    const firstUserMessage = messages.find((message) => message.sender === 'user');
    if(!firstUserMessage || typeof firstUserMessage.message !== 'string'){
        return 'New conversation';
    }
    const text = firstUserMessage.message.trim();
    return text.length > 32 ? text.slice(0, 32) + '…' : text;
}

function App(){
    const [chatMessages, setChatMessages] = useState([]);
    const [theme, setTheme] = useState('light');
    const [history, setHistory] = useState([]);
    const [activeHistoryId, setActiveHistoryId] = useState(null);
    const [showHistory, setShowHistory] = useState(false);

    function archiveCurrentChat(){
        const realMessages = chatMessages.filter((message) => message.id !== 'loading');
        if(realMessages.length === 0){
            return;
        }
        const entry = {
            id: activeHistoryId ?? crypto.randomUUID(),
            title: buildTitle(realMessages),
            messages: realMessages,
            updatedAt: Date.now()
        };
        setHistory((prev) => [entry, ...prev.filter((item) => item.id !== entry.id)]);
    }

    function handleNewChat(){
        archiveCurrentChat();
        setChatMessages([]);
        setActiveHistoryId(null);
    }

    function handleSelectHistory(id){
        if(id === activeHistoryId){
            return;
        }
        archiveCurrentChat();
        const entry = history.find((item) => item.id === id);
        if(!entry){
            return;
        }
        setChatMessages(entry.messages);
        setActiveHistoryId(id);
    }

    return(
        <div className={`workspace theme-${theme} ${showHistory ? 'history-open' : ''}`}>
            <HistoryPanel
                history={history}
                activeId={activeHistoryId}
                onSelect={handleSelectHistory}
                onNewChat={handleNewChat}
            />
            <div className="app-container">
                <div className="bg-spiral" aria-hidden="true" />
                <header className="app-header">
                    <div className="app-brand">
                        <HistoryToggle open={showHistory} onClick={() => setShowHistory((v) => !v)} />
                        <span className="app-brand-dot" />
                        <h1 className="app-title">Chatbot</h1>
                    </div>
                    <div className="header-actions">
                        <RefreshButton onRefresh={handleNewChat} />
                        <ThemeToggle theme={theme} setTheme={setTheme} />
                    </div>
                </header>
                <ChatMessages
                    chatMessages = {chatMessages}
                />
                <ChatInput
                    chatMessages = {chatMessages}
                    setChatMessages = {setChatMessages}
                />
            </div>
        </div>
    );
}

export default App