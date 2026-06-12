import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Download, Lock, Printer, X } from 'lucide-react';
import './styles.css';

const SITE_PASSWORD = 'scorbunny';

const letter = {
  title: 'First Letter',
  envelopeTo: 'For my favorite person',
  envelopeNote: 'click to open',
  file: '/assets/letters/letter-1.svg',
  date: 'June 2026',
};

const memories = [
  {
    title: 'Memory one',
    caption: 'Replace this with a real photo and caption.',
    image: null,
    date: 'Soon',
  },
  {
    title: 'Memory two',
    caption: 'This page can become a little scrapbook.',
    image: null,
    date: 'Soon',
  },
  {
    title: 'Memory three',
    caption: 'Add your own images inside public/assets/memories.',
    image: null,
    date: 'Soon',
  },
];

function App() {
  const [unlocked, setUnlocked] = useState(
    () => localStorage.getItem('letter-site-unlocked') === 'yes'
  );
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState('letters');
  const [openLetter, setOpenLetter] = useState(false);

  function unlock(event) {
    event.preventDefault();

    if (password === SITE_PASSWORD) {
      localStorage.setItem('letter-site-unlocked', 'yes');
      setUnlocked(true);
      setError('');
    } else {
      setError('try again');
    }
  }

  function lockSite() {
    localStorage.removeItem('letter-site-unlocked');
    setUnlocked(false);
    setPassword('');
    setOpenLetter(false);
  }

  if (!unlocked) {
    return (
      <PasswordScreen
        password={password}
        setPassword={setPassword}
        error={error}
        onSubmit={unlock}
      />
    );
  }

  return (
    <main className="app">
      <header className="top-nav">
        <div className="brand">
          {/* <span className="brand-dot" /> */}
        </div>

        <nav aria-label="Main navigation">
          <button
            className={activeTab === 'letters' ? 'active' : ''}
            onClick={() => setActiveTab('letters')}
          >
            Letters
          </button>

          <button
            className={activeTab === 'memories' ? 'active' : ''}
            onClick={() => setActiveTab('memories')}
          >
            Photo Album
          </button>
        </nav>

        <button className="tiny-button" onClick={lockSite}>
          lock
        </button>
      </header>

      {activeTab === 'letters' ? (
        <LettersPage
          letter={letter}
          openLetter={openLetter}
          setOpenLetter={setOpenLetter}
        />
      ) : (
        <MemoriesPage memories={memories} />
      )}
    </main>
  );
}

function PasswordScreen({ password, setPassword, error, onSubmit }) {
  return (
    <main className="password-page">
      <div className="password-sunbeam" />

      <section className="password-card">

        <div className="lock-badge">
          <Lock size={22} />
        </div>

        <h1>You have mail !</h1>
        <p>hint: pokemon card i signed (lowercase)</p>

        <form onSubmit={onSubmit}>
          <input
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="enter password"
            autoFocus
          />

          <button type="submit">Enter</button>
        </form>

        {error && <span className="error">{error}</span>}
      </section>
    </main>
  );
}

function LettersPage({ letter, openLetter, setOpenLetter }) {
  return (
    <section className="desk-wrap">
      <div className="desk-card">
        <div className="window-light" />
        <div className="desk-grain" />

        <button
          className={`envelope-button ${openLetter ? 'is-open' : ''}`}
          onClick={() => setOpenLetter(true)}
          aria-label="Open letter"
        >
        <img
          className="envelope-image"
          src="/assets/envelope-closed.png"
          alt="Letter envelope"
        />

          <span className="click-hint">click the envelope to open</span>
        </button>
      </div>

      {openLetter && (
        <LetterModal letter={letter} onClose={() => setOpenLetter(false)} />
      )}
    </section>
  );
}

function LetterModal({ letter, onClose }) {
  function printLetter() {
    const printWindow = window.open(letter.file, '_blank');

    if (printWindow) {
      printWindow.onload = () => printWindow.print();
    }
  }

  return (
    <div className="modal-backdrop">
      <article className="letter-modal">
        <div className="modal-actions">
          <div>
            <h2>{letter.title}</h2>
            <p>{letter.date}</p>
          </div>

          <div className="action-row">
            <a className="icon-button" href={letter.file} download>
              <Download size={18} />
              Download
            </a>

            {/* <button className="icon-button" onClick={printLetter}>
              <Printer size={18} />
              Print
            </button> */}

            <button className="round-button" onClick={onClose}>
              <X size={20} />
            </button>
          </div>
        </div>

        <div className="letter-viewer">
          <img src={letter.file} alt="Handwritten letter" />
        </div>
      </article>
    </div>
  );
}

function MemoriesPage({ memories }) {
  return (
    <section className="memories-page">
      <div className="section-heading">
        <h1>Memories</h1>
        <p>photos, captions, and tiny moments.</p>
      </div>

      <div className="memory-grid">
        {memories.map((memory, index) => (
          <article
            className="memory-card"
            key={memory.title}
            style={{
              rotate: `${index % 2 === 0 ? '-1.2deg' : '1.1deg'}`,
            }}
          >
            <span className="tape tape-left" />
            <span className="tape tape-right" />

            <div className="memory-photo">
              {memory.image ? (
                <img src={memory.image} alt={memory.title} />
              ) : (
                <span>add photo</span>
              )}
            </div>

            <h3>{memory.title}</h3>
            <p>{memory.caption}</p>
            <small>{memory.date}</small>
          </article>
        ))}
      </div>
    </section>
  );
}

createRoot(document.getElementById('root')).render(<App />);