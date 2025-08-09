import React from 'react'
import './karigar.css'
const KarigarConnect = () => {
  return (
    <>
     
      <div className="karigar-connect-container">
        <div className="main-content">
          <header className="header">
            <div className="logo">KarigarConnect</div>
            <nav className="nav-links">
              <a href="#">Recommended Places</a>
              <a href="#">About us</a>
              <a href="#">Contact</a>
            </nav>
            <button className="login-btn">Login</button>
          </header>

          <main className="hero-section">
            <div className="hero-text">
              <h1>
                Hotel for <span className="highlight">memorable</span> moments rich in emotions
              </h1>
              <p>
                We have 459 rooms spread throughout Indonesia with room standards
                equivalent to 5 star hotels.
              </p>
              <button className="tour-btn">
                <span className="play-icon">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                    <path d="M10.804 8 5 4.633v6.734L10.804 8z"/>
                    <path d="M0 8a8 8 0 1 1 16 0A8 8 0 0 1 0 8zm15 0A7 7 0 1 0 1 8a7 7 0 0 0 14 0z"/>
                  </svg>
                </span>
                Take a tour
              </button>
            </div>
            <div className="hero-image">
              <img 
                src="https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80" 
                alt="Modern hotel exterior"
                onError={(e) => { e.target.onerror = null; e.target.src='https://placehold.co/600x400/cccccc/ffffff?text=Hotel+Image'; }}
              />
              <div className="offer-badge">
                <span className="plus-icon">+</span>
                Get personalised offers now!!
              </div>
            </div>
          </main>

          <div className="search-bar">
            <div className="search-field">
              <label>Location</label>
              <div className="value">Jammu & Kashmir</div>
              <div className="sub-value">Jammu district</div>
            </div>
            <div className="search-field">
              <label>Guests</label>
              <div className="value">3 Person</div>
              <div className="sub-value">2 Adult, 1 Child</div>
            </div>
            <div className="search-field">
              <label>Check-in</label>
              <div className="value">24 July 2022</div>
              <div className="sub-value">Select date</div>
            </div>
            <div className="search-field">
              <label>Check-out</label>
              <div className="value">28 July 2022</div>
              <div className="sub-value">Select date</div>
            </div>
            <button className="search-btn">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 16 16">
                <path d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001c.03.04.062.078.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1.007 1.007 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0z"/>
              </svg>
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default KarigarConnect