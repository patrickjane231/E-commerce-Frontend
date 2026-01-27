import { useState} from 'react'
import './App.css'
import { ChatInput } from './components/ChatInput'
import { ChatMessages } from './components/ChatMessages'

function App() {

  const [chat, setChatMessage] = useState([{
    message: "Hello",
    sender: "user",
    id: crypto.randomUUID()
  }, {
    message: "How can i help you?",
    sender: "robot",
    id: crypto.randomUUID()
  }, {
    message: "flip a coin!",
    sender: "user",
    id: crypto.randomUUID()
  }, {
    message: "Sure! you got shit",
    sender: "robot",
    id: crypto.randomUUID()
  }])

  return (
    <div class="app-container">
      <ChatMessages chat={chat} />
      <ChatInput chat={chat}
        setChatMessage={setChatMessage} />
    </div>
  )
}

export default App
