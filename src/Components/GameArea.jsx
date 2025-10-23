import React, { useState } from "react";

export default function GameArea({ onClick, isEvasive, teleport }) {
  const [position, setPosition] = useState({ top: '50%', left: '50%' });
  const [visible, setVisible] = useState(true);

  // Function to play sound
  const playSound = () => {
    const audio = new Audio('/Audio/computer-mouse-click-02-383961.mp3');
    audio.play().catch(() => {
      // Handle any errors silently
    });
  };

  // Function to get a random position
  const getRandomPosition = () => {
    const top = Math.floor(Math.random() * 70) + 10;
    const left = Math.floor(Math.random() * 70) + 10;
    return { top: `${top}%`, left: `${left}%` };
  };

  // Handle button click
  const handleClick = () => {
    if (!visible) return;
    playSound(); // Play sound when button is clicked
    onClick();
    

    if (teleport) {
      setVisible(false);
      const delay = Math.random() * 1000 + 500;
      setTimeout(() => {
        setPosition(getRandomPosition());
        setVisible(true);
      }, delay);
    } else {
      setPosition(getRandomPosition());
    }
  };

  // Handle mouse hover
  const handleHover = () => {
    if (isEvasive && visible) {
      setPosition(getRandomPosition());
    }
  };

  return (
    <div className="position-relative -100" style={{ height: '60vh' }}>
      {visible && (
        <button
          onClick={handleClick}
          onMouseEnter={handleHover}
          style={{
            position: 'absolute',
            top: position.top,
            left: position.left,
            transform: 'translate(-50%, -50%)',
            transition: 'top 0.3s ease, left 0.3s ease'
          }}
          className={`btn ${isEvasive ? 'btn-danger' : 'btn-warning'}`}
        >
          Try IT OUT❊
        </button>
      )}
    </div>
  );
}
