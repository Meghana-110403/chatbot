import RobotProfile from '../assets/robot.png'
import UserProfile from '../assets/user.png'
export function ChatMessage(props){
    const message = props.message;
    const sender = props.sender;
    if(sender === 'robot'){
        return(
            <div className="message-robot">
                <img src={RobotProfile} className="profile" />
                <div className="message-style">
                    {message}
                </div>
            </div>
        );
    }
    return(
        <div className="message-user">
            <div className="message-style">
                {message}
            </div>
            <img src={UserProfile} className="profile"/>
        </div>
    );
}