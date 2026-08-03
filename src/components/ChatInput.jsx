import { useState } from 'react'
import {Chatbot} from 'supersimpledev'
import { TypingIndicator } from './TypingIndicator'

export function ChatInput({chatMessages,setChatMessages}){
    const [inputText, setInputText] = useState('');
    const [ isLoading, setIsLoading] = useState(false);
    function saveInputText(event){
        setInputText(event.target.value);
    }
    async function SendMessage(){
        if(isLoading){
            return;
        }
        if(inputText === ''){
            return;
        }
        const newChatMessages =[
            ...chatMessages,
            {
            message:inputText,
            sender:'user',
            id: crypto.randomUUID()
            }
        ]
        setChatMessages([ 
            ...newChatMessages,
            { message: <TypingIndicator />,
            sender:'robot',
            id:'loading'
        }
        ]);
        setInputText('');
        setIsLoading(true);
        const response = await Chatbot.getResponseAsync(inputText);
        setChatMessages(
        [...newChatMessages,
        {
            message:response,
            sender:'robot',
            id: crypto.randomUUID()
        }
        ]);
        setIsLoading(false);
        //setInputText('');
    }
    function KeyDown(event){
        if(event.key === 'Enter'){
            SendMessage();
        }
        if(event.key === 'Escape'){
            setInputText('');
        }
    }
    return(
        <div className = "chat-container">
            <input placeholder="Send a message to chatbot"
                size="50"
                onChange={saveInputText}
                onKeyDown={KeyDown}
                value={inputText}
                className="chat-input"
            />
            <button onClick={SendMessage}
                className="send-button"
                disabled={isLoading}>
                Send
            </button>
        </div>
    );
}