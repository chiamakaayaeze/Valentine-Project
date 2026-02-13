import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import './App.css';

// --- Components ---

const FloatingHearts = () => {
  const hearts = Array.from({ length: 15 });
  return (
    <div className="hearts-bg">
      {hearts.map((_, i) => (
        <motion.div
          key={i}
          className="floating-heart"
          initial={{ y: "100vh", x: Math.random() * 100 + "vw", opacity: 0 }}
          animate={{ y: "-10vh", opacity: [0, 1, 0] }}
          transition={{ duration: Math.random() * 5 + 5, repeat: Infinity, ease: "linear", delay: Math.random() * 5 }}
        >❤️</motion.div>
      ))}
    </div>
  );
};

const Countdown = ({ onComplete }) => {
  const calculateTimeLeft = () => {
  
    const targetDate = new Date('February 14, 2026 00:00:00').getTime();
    const now = new Date().getTime();
    const difference = targetDate - now;
    if (difference <= 0) return null;
    return {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((difference / 1000 / 60) % 60),
      seconds: Math.floor((difference / 1000) % 60),
    };
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  useEffect(() => {
    const timer = setInterval(() => {
      const remaining = calculateTimeLeft();
      if (!remaining) {
        onComplete();
        clearInterval(timer);
      } else {
        setTimeLeft(remaining);
      }
    }, 1000);
    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="countdown-container">
      <FloatingHearts />
      <h2 className="script-font">Almost there, Babe... 🌹</h2>
      <p className="teaser-text">Something special is being compiled just for you. See you on the 14th.</p>
      <div className="timer-display">
        {Object.entries(timeLeft || {}).map(([unit, value]) => (
          <div key={unit} className="time-block">
            <span>{value}</span>
            <p>{unit}</p>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

const ReasonCard = ({ reason, isLast }) => {
  const [isFlipped, setIsFlipped] = useState(false);

  const handleFlip = () => {
    console.log("Card clicked!");
    if (!isFlipped && isLast) {
      confetti({ particleCount: 150, spread: 70, origin: { y: 0.6 }, colors: ['#ff4d6d', '#ff758f', '#ffffff'] });
    }
    setIsFlipped(!isFlipped);
  };

  return (
    <div className="card-container" onClick={handleFlip}>
      <motion.div 
        className={`card-inner ${isFlipped ? 'is-flipped' : ''}`}
        whileTap={{ scale: 0.95 }}
      >
        <div className="card-front">
          <span className="emoji-display">{reason.emoji}</span>
          <h2>Reason #{reason.id}</h2>
          <p className="tap-hint">Tap to open 💌</p>
        </div>
        <div className="card-back">
          <h3>{reason.title}</h3>
          <p>{reason.text}</p>
          <span className="heart-icon">❤️</span>
        </div>
      </motion.div>
    </div>
  );
};

// --- Main App ---

export default function App() {
  const [isLocked, setIsLocked] = useState(true);

  // Variable renamed to 'reasons' to match your map function
  const reasons = [
    { id: 1, emoji: "🛡️", title: "Safe Space", text: "Because no matter how hectic school gets, being with you feels like peace." },
    { id: 2, emoji: "🥘", title: "The Last Piece", text: "You always offer me the last piece of chicken, and that is true love." },
    { id: 3, emoji: "🪐", title: "My World", text: "Simply because life is just... better, brighter, and funnier with you in it." }
  ];

  const additionalReasons = [
    { id: 4, emoji: "🎧", title: "Shared Playlist", text: "The way our music tastes somehow clicked perfectly from day one." },
    { id: 5, emoji: "🍟", title: "The Food Thief", text: "Because you never complain when I take out of your food, even when I said I wasn't hungry." },
    { id: 6, emoji: "🩺", title: "My Healer", text: "How you always know exactly which medicine I need when I’m feeling under the weather." },
    { id: 7, emoji: "🧗‍♂️", title: "Always Motivating", text: "You’re the reason I keep pushing myself, even when my code (and life) gets messy." },
    { id: 8, emoji: "🤫", title: "Silent Comfort", text: "I love that we can sit in total silence for hours and it never feels awkward." },
    { id: 9, emoji: "🍳", title: "Chef's Kiss", text: "Your legendary cooking—or even just the way you make the perfect spaghetti" },
    { id: 10, emoji: "🗺️", title: "My North Star", text: "Because whenever I’m lost or overwhelmed, you're the one who helps me find my way." },
    { id: 11, emoji: "🎭", title: "Inside Jokes", text: "We have a whole language of jokes that nobody else on earth would understand." },
    { id: 12, emoji: "🔋", title: "Social Battery", text: "For being the person I don't need a break from when my social battery hits 0%." },
    { id: 13, emoji: "👔", title: "Hype Man", text: "The way you brag about my wins to your friends like they’re your own." },
    { id: 14, emoji: "🧸", title: "Best Hugs", text: "Because one hug from you can literally reset my entire bad day." },
    { id: 15, emoji: "🍿", title: "Movie Critic", text: "Our heated debates about whether a movie was actually good or a total waste of time." },
    { id: 16, emoji: "🕰️", title: "Time Flies", text: "How 5 hours with you feels like 5 minutes every single time." },
    { id: 17, emoji: "🌦️", title: "My Umbrella", text: "For protecting me from the rainy days of life with your constant optimism." },
    { id: 18, emoji: "🗳️", title: "Decision Maker", text: "For picking where we eat when I’ve been saying 'I don't know' for thirty minutes." },
    { id: 19, emoji: "👣", title: "Future Plans", text: "I love that every time I think about the future, you’re already standing there in it." },
    { id: 20, emoji: "📸", title: "Memory Keeper", text: "For all the random 'ugly' photos you take of me that I actually ended up loving." },
    { id: 21, emoji: "🧊", title: "Cool Head", text: "How you stay calm and collected even when I'm panicking over a deadline." },
    { id: 22, emoji: "💌", title: "Small Notes", text: "The random 'I love you' texts that always seem to come exactly when I need them." },
    { id: 23, emoji: "👨‍💻", title: "The Best Project", text: "Of all the code I've written, being your partner is my favorite project. Happy Valentine's Day!" }
  ];

  
  const allReasons = [...reasons, ...additionalReasons];

  return (
    <div className="app-wrapper">
      <AnimatePresence>
        {isLocked ? (
          <motion.div key="loader" exit={{ opacity: 0 }}>
            <Countdown onComplete={() => setIsLocked(false)} />
          </motion.div>
        ) : (
          <motion.div key="content" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <h1 className="main-title script-font">Reasons Why I Love You</h1>
            <div className="card-grid">
              {allReasons.map((reason, index) => (
                <ReasonCard 
                  key={reason.id} 
                  reason={reason} 
                  isLast={index === allReasons.length - 1} 
                />
              ))}
            </div>
            
            <motion.section 
              className="about-us-section"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className="glass-stats">
                <div className="stat-item"><h3>365+</h3><p>Days</p></div>
                <div className="stat-item"><h3>∞</h3><p>Jokes</p></div>
                <div className="stat-item"><h3>1k+</h3><p>Chats</p></div>
              </div>
              <p className="footer-note">Built with ❤️ and React by Your One and only true love, Me!</p>
            </motion.section>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}