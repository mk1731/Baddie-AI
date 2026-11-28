
function Header({ onHistory, onSettings }) {
  return (
    <header className="app-header">
      <div className="header-actions">
        <span className="connection-indicator" />
        <span className="connection-text">SYSTEM READY</span>

        <button
          className="header-button"
          onClick={onHistory}
          aria-label="History"
          title="History"
        >
          <svg viewBox="0 0 24 24" fill="none">
            <path
              d="M3 12a9 9 0 1 0 2.6-6.35L3 8"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
            <path
              d="M3 3v5h5M12 7v5l3 2"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>

        <button
          className="header-button"
          onClick={onSettings}
          aria-label="Settings"
          title="Settings"
        >
          <svg viewBox="0 0 24 24" fill="none">
            <path
              d="M12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7Z"
              stroke="currentColor"
              strokeWidth="1.6"
            />
            <path
              d="M19.4 13.5a7.7 7.7 0 0 0 0-3l-1.8-.5a6 6 0 0 0-.6-1.4l.9-1.6a8 8 0 0 0-2.1-2.1l-1.6.9a6 6 0 0 0-1.4-.6L12.3 3h-.6l-.5 2.2a6 6 0 0 0-1.4.6l-1.6-.9a8 8 0 0 0-2.1 2.1l.9 1.6a6 6 0 0 0-.6 1.4l-1.8.5a7.7 7.7 0 0 0 0 3l1.8.5a6 6 0 0 0 .6 1.4l-.9 1.6a8 8 0 0 0 2.1 2.1l1.6-.9a6 6 0 0 0 1.4.6l.5 2.2h.6l.5-2.2a6 6 0 0 0 1.4-.6l1.6.9a8 8 0 0 0 2.1-2.1l-.9-1.6a6 6 0 0 0 .6-1.4l1.8-.5Z"
              stroke="currentColor"
              strokeWidth="1.3"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>
    </header>
  );
}

export default Header;
