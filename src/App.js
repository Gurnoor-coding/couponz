import './App.css';
import { useEffect, useRef, useState } from 'react';
import {
  FiMail, FiLock, FiSend, FiUsers, FiTag, FiLogOut, FiCheck,
  FiAlertCircle, FiShield, FiZap, FiUnlock, FiArrowRight,
  FiTrendingUp, FiCheckCircle, FiEdit3, FiBell, FiGift, FiInbox, FiChevronDown,
} from 'react-icons/fi';

const API = 'https://h3scynmcn9.execute-api.us-west-1.amazonaws.com';

function App() {
  const [authenticated, setAuthenticated] = useState(false);
  const [toast, setToast] = useState(null);
  const timer = useRef(null);

  useEffect(() => {
    document.title = 'Couponz';
  }, []);

  const notify = (type, text) => {
    setToast({ type, text });
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setToast(null), 3500);
  };

  return (
    <div className="app">
      <div className="bg-glow" />
      {authenticated ? (
        <Dashboard notify={notify} onLogout={() => setAuthenticated(false)} />
      ) : (
        <Login notify={notify} onSuccess={() => setAuthenticated(true)} />
      )}
      {toast && <Toast {...toast} />}
    </div>
  );
}

/* ---------- Brand ---------- */
function Brand({ small }) {
  return (
    <div className={`brand ${small ? 'brand-sm' : ''}`}>
      <span className="brand-mark"><FiTag /></span>
      <span className="brand-name">Couponz</span>
    </div>
  );
}

/* ---------- Login ---------- */
function Login({ onSuccess, notify }) {
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!password) return;
    setLoading(true);
    try {
      const res = await fetch(`${API}/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        onSuccess();
      } else {
        notify('error', data.message || 'Wrong password');
      }
    } catch (err) {
      console.error('Login error:', err);
      notify('error', 'Invalid Password');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="landing">
      {/* ----- Hero + sign in ----- */}
      <div className="login">
        <section className="hero">
          <Brand />
          <h1>Exclusive deals,<br /><span className="accent">straight to the inbox.</span></h1>
          <p className="muted">
            Couponz is how a local spot gets its regulars back on a slow Tuesday.
            People sign up for deals, you send them out, and everybody wins
            (especially whoever's in charge of the tacos).
          </p>
          <ul className="features">
            <li><span className="feature-icon"><FiMail /></span>A list of people who actually asked for this</li>
            <li><span className="feature-icon"><FiSend /></span>One message, the whole list, done</li>
            <li><span className="feature-icon"><FiUsers /></span>Regulars who keep coming back</li>
          </ul>
          <div className="brag">
            <span className="brag-icon"><FiTrendingUp /></span>
            <p>
              Currently serving <strong>1,200+ users</strong> for <strong>RK Indian Food</strong>,
              boosting weekly revenue by <strong className="accent">20%</strong>.
            </p>
          </div>
        </section>

        <form className="card login-card" onSubmit={handleLogin}>
          <div className="card-icon"><FiShield /></div>
          <h2>Admin sign in</h2>
          <p className="muted small">Enter the access password to continue.</p>

          <label className="field field-plain">
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoFocus
            />
          </label>

          <button className="btn btn-primary btn-block" type="submit" disabled={loading || !password}>
            {loading ? <span className="spinner" /> : <>Sign in <FiArrowRight /></>}
          </button>

          <div className="unlock-list">
            <p className="unlock-title">Once you're in:</p>
            <ul>
              <li><FiCheckCircle /> Add people to the list (with their permission, we're not monsters)</li>
              <li><FiCheckCircle /> Write a deal and send it to everyone</li>
              <li><FiCheckCircle /> Lock the send button so the cat can't</li>
            </ul>
          </div>
        </form>
      </div>

      <a href="#demo" className="scroll-cue">
        <span>More info</span>
        <FiChevronDown />
      </a>

      {/* ----- Results ----- */}
      <section className="stats" aria-label="Results">
        <div className="stat">
          <span className="stat-icon"><FiUsers /></span>
          <strong>1,200+</strong>
          <span className="muted small">people on the list</span>
        </div>
        <div className="stat">
          <span className="stat-icon"><FiGift /></span>
          <strong>500+</strong>
          <span className="muted small">coupons, offers &amp; ads sent every two weeks</span>
        </div>
        <div className="stat">
          <span className="stat-icon"><FiZap /></span>
          <strong>+20%</strong>
          <span className="muted small">weekly revenue for RK Indian Food. Not bad for some emails.</span>
        </div>
      </section>

      {/* ----- Product preview ----- */}
      <section id="demo" className="section preview">
        <div className="preview-copy">
          <span className="eyebrow">Sneak peek</span>
          <h2>Two cards. <span className="accent">That's the whole dashboard.</span></h2>
          <p className="muted">
            One to add people, one to send them stuff. We tried to think of a third and couldn't.
          </p>
          <ul className="check-list">
            <li><FiCheck /> Nobody gets added without ticking the opt-in box</li>
            <li><FiCheck /> Room for 2,000 characters, with a counter so you don't ramble</li>
            <li><FiCheck /> Broadcast stays locked until you really mean it</li>
            <li><FiCheck /> One last "you sure?" before anything goes out</li>
          </ul>
        </div>

        <div className="mock" aria-hidden="true">
          <div className="mock-window">
            <div className="mock-bar">
              <span /><span /><span />
              <em>Couponz · Dashboard</em>
            </div>
            <div className="mock-body">
              <div className="mock-card">
                <div className="mock-head"><FiUsers /> Add subscriber</div>
                <div className="mock-input"><FiMail /> jane@example.com</div>
                <div className="mock-check"><span><FiCheck /></span> I agree to receive marketing emails</div>
                <div className="mock-btn">Subscribe <FiArrowRight /></div>
              </div>
              <div className="mock-card">
                <div className="mock-head">
                  <FiZap /> Broadcast
                  <span className="badge badge-live"><FiUnlock /> Armed</span>
                </div>
                <div className="mock-textarea">
                  This weekend only: take 20% off everything with code WEEKEND20. 🎉
                </div>
                <div className="mock-btn"><FiSend /> Send to all subscribers</div>
              </div>
            </div>
          </div>

          <div className="mock-email">
            <div className="mock-email-icon"><FiInbox /></div>
            <div>
              <strong>Couponz</strong>
              <p>This weekend only: take 20% off everything…</p>
            </div>
            <span className="mock-email-tag">Example</span>
          </div>
        </div>
      </section>

      {/* ----- Feature grid ----- */}
      <section id="features" className="section">
        <div className="section-head">
          <span className="eyebrow">What's in the box</span>
          <h2>Small toolkit. Does its job.</h2>
          <p className="muted">
            No 40-tab settings page. Just the stuff you need to get deals out the door.
          </p>
        </div>

        <div className="feature-grid">
          {LANDING_FEATURES.map(({ icon: Icon, title, text }) => (
            <article className="feature-card" key={title}>
              <span className="feature-icon"><Icon /></span>
              <h3>{title}</h3>
              <p className="muted">{text}</p>
            </article>
          ))}
        </div>
      </section>

      {/* ----- How it works ----- */}
      <section className="section">
        <div className="section-head">
          <span className="eyebrow">How it works</span>
          <h2>Three steps. Four if you count coffee.</h2>
        </div>
        <ol className="steps">
          <li className="step">
            <span className="step-num">1</span>
            <h3>Collect</h3>
            <p className="muted">People opt in, and your list grows. No buying sketchy email lists.</p>
          </li>
          <li className="step">
            <span className="step-num">2</span>
            <h3>Compose</h3>
            <p className="muted">Write the deal: two-for-one tacos, 20% off, whatever needs to move this week.</p>
          </li>
          <li className="step">
            <span className="step-num">3</span>
            <h3>Send</h3>
            <p className="muted">Unlock, confirm, hit send. Then go do literally anything else.</p>
          </li>
        </ol>
      </section>

      <section className="section tech">
        <span className="eyebrow">For the nerds</span>
        <p className="muted">
          React up front, Express on Node.js behind it, running serverless on AWS Lambda with
          DynamoDB holding the list. Deployed on Vercel. It scales, so you don't have to think about it.
        </p>
        <div className="tech-tags">
          <span>React</span><span>Node.js</span><span>Express</span>
          <span>AWS Lambda</span><span>DynamoDB</span><span>Vercel</span>
        </div>
      </section>

      <footer className="landing-footer">
        <Brand small />
        <span className="muted small">Made for people who love a good deal.</span>
      </footer>
    </main>
  );
}

const LANDING_FEATURES = [
  { icon: FiCheckCircle, title: 'Opt-in or bust', text: "Nobody gets added without ticking the box. Your list is people who want to hear from you, not people reaching for the spam button." },
  { icon: FiMail, title: 'Typo patrol', text: 'Emails get checked as you type, so half-finished addresses like "jane@" never sneak onto the list.' },
  { icon: FiEdit3, title: 'Say whatever you want', text: "A coupon code, a flash sale, a \"we made soup today.\" It's your message." },
  { icon: FiLock, title: 'The big button has a lid', text: 'Sending stays locked until you arm it, then it asks "are you sure?" one more time. Oops-proof.' },
  { icon: FiShield, title: 'Password at the door', text: 'Only folks with the password get into the dashboard. Everyone else gets this lovely page.' },
  { icon: FiBell, title: 'It tells you what happened', text: 'Saved? Sent? Something broke? A little pop-up tells you right away. No guessing.' },
];

/* ---------- Dashboard ---------- */
function Dashboard({ onLogout, notify }) {
  return (
    <main className="dashboard">
      <header className="topbar">
        <Brand small />
        <button className="btn btn-ghost" onClick={onLogout}>
          <FiLogOut /> Log out
        </button>
      </header>

      <div className="dash-heading">
        <h1>Dashboard</h1>
        <p className="muted">Add subscribers and send announcements to your list.</p>
      </div>

      <div className="grid">
        <Subscribe notify={notify} />
        <Broadcast notify={notify} />
      </div>
    </main>
  );
}

/* ---------- Subscribe ---------- */
function Subscribe({ notify }) {
  const [email, setEmail] = useState('');
  const [optIn, setOptIn] = useState(false);
  const [loading, setLoading] = useState(false);

  const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!valid) return notify('error', 'Enter a valid email address');
    if (!optIn) return notify('error', 'The subscriber must agree to receive marketing emails');
    setLoading(true);
    try {
      const res = await fetch(`${API}/emails`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      console.log('Server response:', data);
      if (!res.ok) throw new Error(data.message || 'Request failed');
      notify('success', 'Email saved!');
      setEmail('');
      setOptIn(false);
    } catch (err) {
      console.error(err);
      notify('error', err.message || 'Could not save email');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="card" onSubmit={handleSubmit}>
      <div className="card-head">
        <div className="card-icon"><FiUsers /></div>
        <div>
          <h2>Add subscriber</h2>
          <p className="muted small">Add an email to the coupon list.</p>
        </div>
      </div>

      <label className="field">
        <FiMail className="field-icon" />
        <input
          type="email"
          placeholder="name@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </label>

      <label className="checkbox">
        <input type="checkbox" checked={optIn} onChange={(e) => setOptIn(e.target.checked)} />
        <span className="checkmark"><FiCheck /></span>
        <span>I agree to receive marketing emails from Couponz</span>
      </label>

      <button className="btn btn-primary btn-block" type="submit" disabled={loading || !valid || !optIn}>
        {loading ? <span className="spinner" /> : <>Subscribe <FiArrowRight /></>}
      </button>
    </form>
  );
}

/* ---------- Broadcast ---------- */
function Broadcast({ notify }) {
  const [enabled, setEnabled] = useState(false);
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSend = async () => {
    if (!message.trim()) return notify('error', 'Write a message first');
    if (!window.confirm('Send this message to every subscriber?')) return;
    setLoading(true);
    try {
      const res = await fetch(`${API}/send-emails`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message }),
      });
      const data = await res.json();
      notify(res.ok ? 'success' : 'error', data.message || (res.ok ? 'Sent!' : 'Send failed'));
      if (res.ok) setMessage('');
    } catch (err) {
      console.error(err);
      notify('error', 'Invalid Password');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={`card ${enabled ? '' : 'card-locked'}`}>
      <div className="card-head">
        <div className="card-icon"><FiZap /></div>
        <div>
          <h2>Broadcast</h2>
          <p className="muted small">Send a custom message to all subscribers.</p>
        </div>
        <span className={`badge ${enabled ? 'badge-live' : ''}`}>
          {enabled ? <><FiUnlock /> Armed</> : <><FiLock /> Locked</>}
        </span>
      </div>

      {!enabled ? (
        <div className="locked">
          <p className="muted small">
            Sending is locked to prevent accidental blasts. Unlock it when you're ready.
          </p>
          <button className="btn btn-outline btn-block" onClick={() => setEnabled(true)}>
            <FiUnlock /> Enable send all
          </button>
        </div>
      ) : (
        <>
          <textarea
            placeholder="Type your announcement here..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            maxLength={2000}
          />
          <div className="row-between">
            <span className="muted small">{message.length}/2000</span>
            <button className="btn btn-ghost btn-sm" onClick={() => setEnabled(false)}>
              <FiLock /> Lock
            </button>
          </div>
          <button className="btn btn-primary btn-block" onClick={handleSend} disabled={loading || !message.trim()}>
            {loading ? <span className="spinner" /> : <><FiSend /> Send to all subscribers</>}
          </button>
        </>
      )}
    </div>
  );
}

/* ---------- Toast ---------- */
function Toast({ type, text }) {
  return (
    <div className={`toast toast-${type}`} role="status">
      {type === 'success' ? <FiCheck /> : <FiAlertCircle />}
      <span>{text}</span>
    </div>
  );
}

export default App;
