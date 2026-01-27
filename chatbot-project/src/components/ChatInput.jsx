import { useState } from "react"
import { Chatbot } from "supersimpledev"
import './ChatInput.css'


export function ChatInput({ chat, setChatMessage }) {

    const [inputText, setInputText] = useState('')

    function saveInputText(event) {
        setInputText(event.target.value)
    }

    function sendMessage() {
        const newChatMessages = [
            ...chat, {
                message: inputText,
                sender: 'user',
                id: crypto.randomUUID()
            }
        ]

        setChatMessage(newChatMessages)

        const response = Chatbot.getResponse(inputText)


        setChatMessage([
            ...newChatMessages, {
                message: response,
                sender: 'robot',
                id: crypto.randomUUID()
            }
        ])

        setInputText('')
    }

    return (
        <div class="chat-input-container">
            <input class='userInput' type="text" onChange={saveInputText} value={inputText} placeholder="Send a message to Chatbot" size="30" />
            <button class="send" onClick={sendMessage}>Send</button>
        </div>
    )
}
