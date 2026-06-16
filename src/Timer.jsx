function Timer({ timeLeft }) {
  const isUrgent = timeLeft <= 3;

  return (
    <div className={`timer ${isUrgent ? 'urgent' : ''}`}>
      <span className="timer-label">Time Left</span>
      <span className="timer-value">{timeLeft}s</span>
      <div className="timer-bar">
        <div
          className="timer-fill"
          style={{ width: `${(timeLeft / 10) * 100}%` }}
        />
      </div>
    </div>
  );
}

export default Timer;