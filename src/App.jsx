import React from 'react';
import './App.css';

function App() {
  return (
    <div className="container">
     
      <nav className="nav">
        <div className="logo">GREENMIND</div>
        <div className="menu">
          <a href="#">Home</a>
          <a href="#">Products</a>
          <a href="#">Contacts</a>
        </div>
        <div className="nav-icons">
          <span>🛒</span>
          <span>👤</span>
          <span className="menu-line">|</span>
          <span>☰</span>
        </div>
      </nav>

    
      <section className="hero-section">
        <div className="hero-card">
          <div className="hero-text">
            <h1>Buy your dream plants</h1>
            <div className="hero-stats">
              <div className="stat">
                <h2>50+</h2>
                <p>Plant Species</p>
              </div>
              <div className="stat-line"></div>
              <div className="stat">
                <h2>100+</h2>
                <p>Customers</p>
              </div>
            </div>
            <div className="search-box">
              <input type="text" placeholder="What are you looking for?" />
              <button className="search-icon">🔍</button>
            </div>
          </div>
          <div className="hero-img-container">
             <div className="dark-circle"></div>
             <div className="dark"></div>
             <img src="src/assets/unsplash_cLaaxa4DSnc-removebg-preview 1.png" alt="plant" className="main-plant" />
             <div className="float-badge">B</div>
          </div>
        </div>
      </section>

     
      <section className="best-selling-section">
        <div className="side-text">
          <h2>Best Selling Plants</h2>
          <p>Easiest way to healthy life by buying your favorite plants</p>
          <button className="btn-more">See More →</button>
        </div>
        <div className="product-list">
          <div className="card">
            <img src="https://media.johnlewiscontent.com/i/JohnLewis/110323373?fmt=auto&$background-off-white$&wid=160&hei=213" alt="plant" />
            <div className="card-info">
              <h4>Natural Plants</h4>
              <p>₱ 1,400.00</p>
            </div>
          </div>
          <div className="card">
            <img src="https://media.johnlewiscontent.com/i/JohnLewis/110323373?fmt=auto" alt="plant" />
            <div className="card-info">
              <h4>Artificial Plants</h4>
              <p>₱ 900.00</p>
            </div>
          </div>
          <div className="card">
            <img src="https://images2.novochag.ru/upload/img_cache/9e9/9e9b4c39c757fb31f764ff60c3ca5af9_cropped_666x534.jpg" alt="plant" />
            <div className="card-info">
              <h4>Artificial Plants</h4>
              <p>₱ 3,500.00</p>
            </div>
          </div>
        </div>
      </section>

      
      <section className="categories-section">
        <div className="cat-header">
          <h2>Categories</h2>
          <p>Find what you are looking for</p>
        </div>
        <div className="cat-grid">
          <div className="cat-item">
            <img src="src/assets/Frame 36.png" alt="Natural" />
            <p>Natural Plants</p>
          </div>
          <div className="cat-item offset-up">
            <img src="src/assets/Frame 38.png" alt="Accessories" />
            <p>Plant Accessories</p>
            <span>Horem ipsum dolor sit amet, consectetur adipiscing elit.</span>
            <button className="explore-btn">Explore →</button>
          </div>
          <div className="cat-item">
            <img src="src/assets/Frame 37.png" alt="Artificial" />
            <p>Artificial Plants</p>
          </div>
        </div>
      </section>

  
      <section className="testimonials-section">
        <div className="header-row">
          <h2 className="title">What customers say about <br /> GREEMIND?</h2>
          <div className="slider-controls">
            <span className="line-active"></span>
            <span className="dot"></span>
            <span className="dot"></span>
          </div>
        </div>

        <div className="cards-container">
          <div className="testimonial-card">
            <p className="quote-text">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos.
            </p>
            <div className="card-bottom">
              <div className="profile-group">
                <div className="image-wrapper">
                  <div className="quote-icon">“</div>
                  <img src="src/assets/unsplash_5aGUyCW_PJw-removebg-preview.png" alt="John" className="avatar" />
                </div>
                <div className="profile-info">
                  <h4 className="user-name">John Doe</h4>
                  <p className="user-role">Youtuber</p>
                </div>
              </div>
              <div className="rating-badge">★ 4.5</div>
            </div>
          </div>

          <div className="testimonial-card">
            <p className="quote-text">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos.
            </p>
            <div className="card-bottom">
              <div className="profile-group">
                <div className="image-wrapper">
                  <div className="quote-icon">“</div>
                  <img src="src/assets/unsplash_O3ymvT7Wf9U-removebg-preview.png" alt="John" className="avatar" />
                </div>
                <div className="profile-info">
                  <h4 className="user-name">John Doe</h4>
                  <p className="user-role">Youtuber</p>
                </div>
              </div>
              <div className="rating-badge">★ 4.5</div>
            </div>
          </div>
        </div>
      </section>
      
     
      <footer className="footer-section">
        <div className="footer-content">
          <div className="footer-info">
            <h3>GREENMIND</h3>
            <p>We help you find <br/> your dream plant</p>
          </div>
          <div className="footer-links">
            <div className="col">
              <b>Information</b>
              <p>About</p><p>Product</p><p>Blog</p>
            </div>
            <div className="col">
              <b>Company</b>
              <p>Community</p><p>Career</p><p>Our story</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;