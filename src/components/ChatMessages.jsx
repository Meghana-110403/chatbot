import { useEffect } from 'react'
import { useRef } from 'react'
import { ChatMessage } from './ChatMessage'
function useAutoScroll(dependencies){
    const elementRef = useRef(null);
    useEffect(()=>{
        const containerElement = elementRef.current;
        if(containerElement)
        {
            containerElement.scrollTop = containerElement.scrollHeight;
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, dependencies);
    return elementRef;
}
export function ChatMessages({chatMessages}){
    const chatMessagesRef = useAutoScroll([chatMessages]);
    if(chatMessages.length === 0){
        return(
        <div className = "messages-container" ref={chatMessagesRef}>
            <div className = "welcome-message">
                Welcome to the chatbot project! Send a message using the textbox below.
            </div>
        </div>
    );
    }
    return(
        <div className="messages-container" ref={chatMessagesRef}>
            {chatMessages.map((chatMessage)=>{
                return(
                    <ChatMessage
                        message = {chatMessage.message}
                        sender = {chatMessage.sender}
                        key={chatMessage.id}
                    />
                );
            })}
        </div>
    );
}
