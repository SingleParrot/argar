import { useEffect, useRef, useState } from 'react';
import type { FormEvent, KeyboardEvent } from 'react';
import ChatMessage from '../../components/chat/chat.message';
import type { ChatRole } from '../../components/chat/chat.message';
import './chat.css';

type ChatEntry = {
  id: string;
  role: ChatRole;
  content: string;
  timestamp: string;
};

const SUGGESTIONS = [
  'Summarize my documents',
  'What are the key takeaways?',
  'What is in my notes?',
];

function getTimestamp(): string {
  return new Date().toLocaleTimeString('de-DE', {
    hour: '2-digit',
    minute: '2-digit',
  });
}

function Chat() {
  const [messages, setMessages] = useState<ChatEntry[]>([]);
  const [input, setInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [messages]);

  const resizeTextarea = () => {
    const element = textareaRef.current;
    if (!element) return;
    element.style.height = 'auto';
    element.style.height = `${Math.min(element.scrollHeight, 160)}px`;
  };

  const handleSend = () => {
    const content = input.trim();
    if (!content) return;

    const userEntry: ChatEntry = {
      id: crypto.randomUUID(),
      role: 'user',
      content,
      timestamp: getTimestamp(),
    };

    setMessages((previous) => [...previous, userEntry]);
    setInput('');

    requestAnimationFrame(() => {
      if (textareaRef.current) {
        textareaRef.current.style.height = 'auto';
      }
    });

    // TODO: Backend integration (Gin API) – send the message and receive an answer
    // const response = await fetch('/api/chat', {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify({ message: content, history: messages }),
    // });
    // if (!response.ok) throw new Error('Chat request failed');
    // const data: { answer: string; sources?: string[] } = await response.json();
    // setMessages((previous) => [
    //   ...previous,
    //   {
    //     id: crypto.randomUUID(),
    //     role: 'assistant',
    //     content: data.answer,
    //     timestamp: getTimestamp(),
    //   },
    // ]);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    handleSend();
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === 'Enter' && !event.shiftKey && !event.nativeEvent.isComposing) {
      event.preventDefault();
      handleSend();
    }
  };

  const handleSuggestion = (suggestion: string) => {
    setInput(suggestion);
    textareaRef.current?.focus();
  };

  const handleReset = () => {
    setMessages([]);
    setInput('');
    textareaRef.current?.focus();
  };

  return (
    <section className="chat-page" id="chat" aria-label="Chat">
      <header className="chat-header">
        <div>
          <h1 className="chat-title">Chat</h1>
          <p className="chat-subtitle">Query your knowledge base</p>
        </div>

        {messages.length > 0 && (
          <button type="button" className="chat-reset" onClick={handleReset}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M4 7h16M9.5 7V4.75A1.75 1.75 0 0111.25 3h1.5A1.75 1.75 0 0114.5 4.75V7m-8 0l.8 11.25A1.75 1.75 0 009.05 20h5.9a1.75 1.75 0 001.75-1.75L17.5 7"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            Clear chat
          </button>
        )}
      </header>

      <div
        className="chat-messages"
        role="log"
        aria-live="polite"
        aria-label="Chat history"
      >
        {messages.length === 0 ? (
          <div className="chat-empty">
            <h2>Ask a question about your documents</h2>
            <p>
              Argar answers your questions based on the files in your Filespace.
            </p>
            <div className="chat-suggestions">
              {SUGGESTIONS.map((suggestion) => (
                <button
                  key={suggestion}
                  type="button"
                  className="chat-suggestion"
                  onClick={() => handleSuggestion(suggestion)}
                >
                  {suggestion}
                </button>
              ))}
            </div>
          </div>
        ) : (
          messages.map((message) => (
            <ChatMessage
              key={message.id}
              role={message.role}
              content={message.content}
              timestamp={message.timestamp}
            />
          ))
        )}
        <div ref={messagesEndRef} />
      </div>

      <footer className="chat-composer">
        <form className="composer-form" onSubmit={handleSubmit}>
          <textarea
            ref={textareaRef}
            className="composer-input"
            value={input}
            onChange={(event) => {
              setInput(event.target.value);
              resizeTextarea();
            }}
            onKeyDown={handleKeyDown}
            placeholder="Write a message…"
            aria-label="Write a message"
            rows={1}
          />
          <button
            type="submit"
            className="composer-send"
            disabled={!input.trim()}
            aria-label="Send message"
            title="Send"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M4.5 12L20 4.5l-4.2 15.5-4.1-5.4-7.2-2.6z"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </form>
        <p className="composer-hint">
          Enter to send · Shift + Enter for a new line
        </p>
      </footer>
    </section>
  );
}

export default Chat;
