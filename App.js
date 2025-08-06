import React from 'react';
import './App.css';
import { Fade, Zoom } from 'react-awesome-reveal';

function App() {
  return (
    <div className="App">
      <header className="App-header" style={{ padding: '60px 20px', backgroundColor: '#282c34', color: 'white' }}>
        <Fade direction="down">
          <h1 style={{ fontSize: '3rem', marginBottom: '10px' }}>Hi, I'm Sreeteja Cherakucherla</h1>
          <p style={{ fontSize: '1.5rem' }}>A Passionate Web Developer from Hyderabad</p>
        </Fade>
      </header>

      <section style={{ padding: '50px 20px' }}>
        <Zoom>
          <h2>About Me</h2>
          <p>
            I'm a React.js developer with a strong foundation in building responsive, scalable, and user-friendly web applications.
            I enjoy turning complex problems into simple, beautiful, and intuitive solutions. My goal is to keep learning and growing
            as a developer while contributing to meaningful projects.
          </p>
          <p>
            Outside coding, I’m curious about design, productivity tools, and tech trends. I value clean code, teamwork, and continuous improvement.
          </p>
        </Zoom>
      </section>

      <section style={{ padding: '50px 20px', backgroundColor: '#f0f0f0' }}>
        <Fade direction="left">
          <h2>Projects</h2>
          <ul style={{ lineHeight: '1.8' }}>
            <li><strong>Online Retail App:</strong> A complete e-commerce platform with cart, payment gateway, and admin dashboard.</li>
            <li><strong>Electricity Bill Management System:</strong> Used to manage billing, usage tracking, and payment reminders.</li>
            <li><strong>Personal Portfolio:</strong> This very site! Built with React, animations, and responsive design principles.</li>
          </ul>
        </Fade>
      </section>

      <section style={{ padding: '50px 20px' }}>
        <Fade direction="right">
          <h2>Skills</h2>
          <p>React.js, JavaScript, HTML5, CSS3, Node.js, Git & GitHub, REST APIs, UI/UX Fundamentals</p>
        </Fade>
      </section>

      <section style={{ padding: '50px 20px', backgroundColor: '#f0f0f0' }}>
        <Fade cascade>
          <h2>Contact</h2>
          <p>Email: <a href="mailto:sreetejacherakucherla@gmail.com">sreetejacherakucherla@gmail.com</a></p>
          <p>Phone: <a href="tel:+918520061027">8520061027</a></p>
          <p>Location: Hyderabad, India</p>
          <p>LinkedIn: <a href="https://www.linkedin.com/in/sreeteja-reddy" target="_blank" rel="noopener noreferrer">View Profile</a></p>
          <p>GitHub: <a href="https://github.com/Sreeteja1324" target="_blank" rel="noopener noreferrer">Sreeteja1324</a></p>
        </Fade>
      </section>

      <footer style={{ textAlign: 'center', padding: '30px 10px', backgroundColor: '#282c34', color: 'white' }}>
        <p>© 2025 Sreeteja Cherakucherla. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;

