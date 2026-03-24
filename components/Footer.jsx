"use client";
export default function Footer() {
  return (
    <footer className="footer">
      {/* Social Icons */}
      <div className="footer-social">
        <a href="#" aria-label="Facebook" className="social-link">
          <svg width="18" height="18" fill="white" viewBox="0 0 24 24">
            <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
          </svg>
        </a>
        <a href="#" aria-label="Twitter" className="social-link">
          <svg width="18" height="18" fill="white" viewBox="0 0 24 24">
            <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z" />
          </svg>
        </a>
        <a href="#" aria-label="YouTube" className="social-link">
          <svg width="18" height="18" fill="white" viewBox="0 0 24 24">
            <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.95C18.88 4 12 4 12 4s-6.88 0-8.59.47A2.78 2.78 0 0 0 1.46 6.42 29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.95 1.95C5.12 20 12 20 12 20s6.88 0 8.59-.47a2.78 2.78 0 0 0 1.95-1.95A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z" />
            <polygon
              fill="#2a2a2a"
              points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02"
            />
          </svg>
        </a>
        <div style={{ marginLeft: "auto" }}>
          <button
            className="scroll-top-btn"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label="Scroll to top"
          >
            <svg
              width="12"
              height="12"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="18 15 12 9 6 15" />
            </svg>
          </button>
        </div>
      </div>

      <hr className="footer-hr" />

      {/* Resource Links */}
      <div className="footer-links-section">
        <p className="footer-resource-label">Resource</p>
        <div className="footer-links-grid">
          <div className="footer-link-col">
            <a href="#" className="footer-link">
              Creator Support
            </a>
            <a href="#" className="footer-link">
              Published On Epic
            </a>
            <a href="#" className="footer-link">
              Profession
            </a>
            <a href="#" className="footer-link">
              Company
            </a>
          </div>
          <div className="footer-link-col">
            <a href="#" className="footer-link">
              Fan Work Policy
            </a>
            <a href="#" className="footer-link">
              User Exp Service
            </a>
            <a href="#" className="footer-link">
              User Liscence
            </a>
          </div>
          <div className="footer-link-col">
            <a href="#" className="footer-link">
              Online Service
            </a>
            <a href="#" className="footer-link">
              Community
            </a>
            <a href="#" className="footer-link">
              Epic Newsroom
            </a>
          </div>
          <div className="footer-link-col">
            <a href="#" className="footer-link">
              Battle Breakers
            </a>
            <a href="#" className="footer-link">
              Fortnite
            </a>
            <a href="#" className="footer-link">
              Infinity Blade
            </a>
          </div>
          <div className="footer-link-col">
            <a href="#" className="footer-link">
              Robo Recall
            </a>
            <a href="#" className="footer-link">
              Shadow Complex
            </a>
            <a href="#" className="footer-link">
              Unreal Tournament
            </a>
          </div>
        </div>
      </div>

      <hr className="footer-hr" />

      {/* Copyright */}
      <div className="footer-bottom">
        <p className="footer-copy">
          © 2022, Epic Games, Inc. All rights reserved. Epic, Epic Games, Epic
          Games logo, Fortnite, Fortnite logo, Unreal, Unreal Engine, Unreal
          Engine logo, Unreal Tournament ) and the Unreal Tournament logo are
          trademarks or registered trademarks of Epic Games, Inc. in the United
          States of America and elsewhere. Other brand or product names are
          trademarks of their respective owners. Transactions outside the United
          States are handled through Epic Games International, S.à r.l..
        </p>
      </div>

      <hr className="footer-hr" />

      {/* Bottom Links */}
      <div className="footer-legal">
        <div className="footer-legal-links">
          <a href="#" className="footer-legal-link">
            Terms of Service
          </a>
          <a href="#" className="footer-legal-link">
            Privacy Policy
          </a>
          <a href="#" className="footer-legal-link">
            Store Refund Policy
          </a>
        </div>
        {/* Epic QR/Logo bottom right */}
        <div className="footer-logo-bottom">
          <img src="/assets/image 2.png" alt="" />
        </div>
      </div>
    </footer>
  );
}
