import { useRef, useEffect } from 'react'
import { ChatMessage } from './ChatMessage';
import './ChatMessages.css'

export function ChatMessages({ chat }) {
    //hooks => lets add react features (like useState adds features, useEffects runs some code after the component is completed or updated)

    const chatMessageRef = useRef(null); //also an hook , lets  you save an element from a component,it's start off empty so we use null
    //this creates a ref container with special react features and one of which the features is  we can give this container to react
    //and react can automatically save an HTML element inside the ref
    useEffect(() => {
        const containerElem = chatMessageRef.current;
        if (containerElem) {
            containerElem.scrollTop = containerElem.scrollHeight;
        }

    }, [chat]) //if we give [] array,useEffect runs only onces after the component is created
    //[chat] : now useEffect will also run when chat changes

    return (

        <div class="chat-message-container" ref={chatMessageRef}>

            {chat.map((chatMessage) => {
                return (
                    <>
                        <ChatMessage message={chatMessage.message}
                            sender={chatMessage.sender}
                            key={chatMessage.id} />
                    </>
                )
            })}
        </div>
    )

}