import './chat.message.css';

export type ChatRole = 'user' | 'assistant';

type ChatMessageProps = {
  role: ChatRole;
  content: string;
  timestamp?: string;
  sources?: string[];
  loading?: boolean;
};

function ChatMessage({
  role,
  content,
  timestamp,
  sources,
  loading = false,
}: ChatMessageProps) {
  const isUser = role === 'user';

  return (
    <div className={`message message--${role}`}>
      <div className="message-body">
        <div className="message-bubble">
          {loading ? (
            <span className="message-typing" role="status" aria-label="Generating answer">
              <span />
              <span />
              <span />
            </span>
          ) : (
            <p className="message-text">{content}</p>
          )}

          {!loading && sources && sources.length > 0 && (
            <div className="message-sources">
              <span className="message-sources-label">Sources</span>
              <ul className="message-sources-list">
                {sources.map((source) => (
                  <li key={source} className="message-source">
                    {source}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="message-meta">
          {isUser ? 'You' : 'Argar'}
          {timestamp ? ` · ${timestamp}` : ''}
        </div>
      </div>
    </div>
  );
}

export default ChatMessage;
