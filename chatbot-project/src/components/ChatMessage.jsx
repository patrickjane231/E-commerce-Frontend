import robotProfileImage from '../assets/robot.png'
import userProfileImage from '../assets/user.png'
import './ChatMessage.css'

export function ChatMessage({ message, sender }) {
    return (
        <div class={sender === 'user' ? 'chat-message-user' : 'chat-message-robot'}>
            {sender === 'robot' && <img class="chat-message-profile" src={robotProfileImage} />}
            <div class="chat-message-text">
                {message}
            </div>
            {sender === 'user' && <img class="chat-message-profile" src={userProfileImage} />}

        </div>
    )
}