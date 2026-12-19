import { useEffect, useRef, useState } from 'react';
import { useSiteContent } from '../SiteContentContext';

const DEFAULT_PROMPTS = ['Show all projects', 'What is Snotee?', 'Explain the Physics Lab', 'How can I contact Sadab?'];

export default function AIGuideWidget() {
  const { content } = useSiteContent();
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([]);
  const [busy, setBusy] = useState(false);
  const [provider, setProvider] = useState('');
  const endRef = useRef(null);
  const assistantName = content.settings?.assistantName || 'Sadab.dev Assistant';
  const welcome = content.settings?.assistantWelcome || 'Hello. I can provide information about the projects, technologies, simulations and pages published on this website. How may I assist you?';
  const prompts = content.settings?.assistantQuickPrompts?.filter(Boolean)?.length ? content.settings.assistantQuickPrompts : DEFAULT_PROMPTS;

  useEffect(() => {
    if (!messages.length) setMessages([{ from: 'bot', text: welcome }]);
  }, [welcome, messages.length]);
  useEffect(() => { endRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages, open, busy]);

  async function send(raw) {
    const message = String(raw || '').trim();
    if (!message || busy) return;
    const next = [...messages, { from: 'user', text: message }];
    setMessages(next);
    setInput('');
    setBusy(true);
    try {
      const history = next.slice(1).slice(-8).map(item => ({ role: item.from === 'user' ? 'user' : 'model', text: item.text }));
      const response = await fetch('/api/ai-guide', {
        method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ message, history }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'The assistant is temporarily unavailable.');
      setProvider(data.provider || 'AI');
      setMessages(current => [...current, { from: 'bot', text: data.reply || 'I could not prepare a response. Please rephrase the question.' }]);
    } catch (error) {
      setMessages(current => [...current, { from: 'bot', text: error.message || 'The assistant is temporarily unavailable. Please try again.' }]);
    } finally { setBusy(false); }
  }

  return <>
    <section className={`ai-panel ${open ? 'open' : ''}`} role="dialog" aria-label="Portfolio assistant" aria-modal="false">
      <header className="ai-header"><span className="ai-status-dot"/><div><strong>{assistantName}</strong><br/><span>Portfolio information assistant{provider ? ` · ${provider}` : ''}</span></div></header>
      <div className="ai-messages" aria-live="polite">{messages.map((item, index) => <div key={index} className={`ai-msg ${item.from}`}>{item.text}</div>)}{busy && <div className="ai-msg bot typing" aria-label="Assistant is responding"><i/><i/><i/></div>}<div ref={endRef}/></div>
      <div className="ai-quick">{prompts.slice(0, 4).map(prompt => <button key={prompt} type="button" className="ai-chip" disabled={busy} onClick={() => send(prompt)}>{prompt}</button>)}</div>
      <form className="ai-input-row" onSubmit={event => { event.preventDefault(); send(input); }}><input value={input} onChange={event => setInput(event.target.value)} placeholder="Ask about a project or page…" aria-label="Message the portfolio assistant" maxLength={1200}/><button type="submit" aria-label="Send message" disabled={busy || !input.trim()}>Send</button></form>
    </section>
    <button className="ai-fab" type="button" onClick={() => setOpen(value => !value)} aria-label={open ? 'Close assistant' : 'Open portfolio assistant'} aria-expanded={open}>{open ? '×' : 'AI'}</button>
  </>;
}
