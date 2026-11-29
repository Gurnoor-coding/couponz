import './App.css';
import { useEffect, useRef, useState } from 'react';
import {
  FiMail, FiLock, FiSend, FiUsers, FiTag, FiLogOut, FiCheck,
  FiAlertCircle, FiShield, FiZap, FiUnlock, FiArrowRight,
  FiTrendingUp, FiCheckCircle, FiEdit3, FiBell, FiInbox, FiChevronDown,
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
            Couponz is the email list behind RK Indian Food's deals. People sign up,
            we send them coupons, and they show up hungry. That's pretty much it.
          </p>
          <ul className="features">
            <li><span className="feature-icon"><FiMail /></span>Only people who signed up get emails</li>
            <li><span className="feature-icon"><FiSend /></span>Send one deal to the whole list at once</li>
            <li><span className="feature-icon"><FiUsers /></span>Keep customers coming back for seconds</li>
          </ul>
          <div className="brag">
            <span className="brag-icon"><FiTrendingUp /></span>
            <p>
              Right now we're sending deals to <strong>1,200+ people</strong> for <strong>RK Indian Food</strong>,
              500+ campaigns every couple of weeks, and weekly sales are up <strong className="accent">20%</strong>.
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
            <p className="unlock-title">After you sign in you can:</p>
            <ul>
              <li><FiCheckCircle /> Add new people to the list (they have to say yes first)</li>
              <li><FiCheckCircle /> Write up a deal and send it to everyone</li>
              <li><FiCheckCircle /> Lock the send button so nobody hits it by accident</li>
            </ul>
          </div>
        </form>
      </div>

      <a href="#demo" className="scroll-cue">
        <span>More info</span>
        <FiChevronDown />
      </a>

      {/* ----- Product preview ----- */}
      <section id="demo" className="section preview">
        <div className="preview-copy">
          <span className="eyebrow">Sneak peek</span>
          <h2>Here's the whole dashboard. <span className="accent">Yep, that's it.</span></h2>
          <p className="muted">
            There's one box for adding people and one for sending them deals. We thought about adding more and decided we like it simple.
          </p>
          <ul className="check-list">
            <li><FiCheck /> People have to check the opt-in box before they're added</li>
            <li><FiCheck /> You get 2,000 characters, which is plenty for a coupon</li>
            <li><FiCheck /> Sending stays locked until you unlock it</li>
            <li><FiCheck /> It asks if you're sure before anything goes out</li>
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
          <span className="eyebrow">Features</span>
          <h2>It doesn't do everything, just the important stuff</h2>
          <p className="muted">
            You won't find a giant settings page here. It sends good deals to people who want them, and that's the job.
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
          <h2>Three steps, and none of them are hard</h2>
        </div>
        <ol className="steps">
          <li className="step">
            <span className="step-num">1</span>
            <h3>Collect</h3>
            <p className="muted">People sign up and agree to get deals, and your list grows on its own.</p>
          </li>
          <li className="step">
            <span className="step-num">2</span>
            <h3>Compose</h3>
            <p className="muted">Write up whatever you're running this week, like 20% off or a lunch special.</p>
          </li>
          <li className="step">
            <span className="step-num">3</span>
            <h3>Send</h3>
            <p className="muted">Unlock it, confirm, and send. Then go grab something to eat.</p>
          </li>
        </ol>
      </section>

      <section className="section tech">
        <span className="eyebrow">How it's built</span>
        <p className="muted">
          The front end is React, and the backend is Express on Node.js running on AWS Lambda,
          with DynamoDB storing the email list. The site itself is hosted on Vercel.
        </p>
        <div className="tech-tags">
          <span>React</span><span>Node.js</span><span>Express</span>
          <span>AWS Lambda</span><span>DynamoDB</span><span>Vercel</span>
        </div>
      </section>

      <footer className="landing-footer">
        <Brand small />
        <span className="muted small">Good deals for people who like to eat.</span>
      </footer>
    </main>
  );
}

const LANDING_FEATURES = [
  { icon: FiCheckCircle, title: 'People opt in first', text: "Nobody gets added unless they agree to get emails, so you're not ending up in anyone's spam folder." },
  { icon: FiMail, title: 'Catches bad emails', text: "If an address is missing something, like everything after the @, it won't let you save it." },
  { icon: FiEdit3, title: 'Write your own messages', text: 'Coupon codes, a weekend sale, or just letting people know the biryani is back. Up to you.' },
  { icon: FiLock, title: 'Hard to send by accident', text: 'The send button stays locked until you unlock it, and then it double-checks with you anyway.' },
  { icon: FiShield, title: 'Admins only', text: 'You need the password to get into the dashboard. Everyone else just gets to look at this page.' },
  { icon: FiBell, title: 'Tells you what happened', text: 'A little message pops up after everything you do, so you know if it worked or if something went wrong.' },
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
