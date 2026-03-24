"use client";
import Link from "next/link";
import { useState } from "react";
import useGameStore from "../store/useGameStore";

export default function Navbar() {
  const [searchVal, setSearchVal] = useState("");
  const cartCount = useGameStore((s) => s.cart.length);
  const wishlistCount = useGameStore((s) => s.wishlist.length);

  return (
    <nav className="navbar">
      {/* Top Bar */}
      <div className="navbar-top">
        <div className="navbar-top-left">
          {/* Epic Games Logo */}
          <Link href="/" className="logo">
            <img src="/assets/image 2.png" alt="Epic Games" />
          </Link>
          <nav className="top-nav-links">
            <Link href="/" className="top-nav-link active">
              STORE
            </Link>
            <Link href="#" className="top-nav-link">
              FAQ
            </Link>
            <Link href="#" className="top-nav-link">
              HELP
            </Link>
            <Link href="#" className="top-nav-link">
              UNREAL ENGINE
            </Link>
          </nav>
        </div>
        <div className="navbar-top-right">
          {/* Globe Icon */}
          <button className="icon-btn" title="Language">
            <img src="/assets/vector.png" alt="" />
          </button>

          <button className="sign-in-btn">
            <svg
              width="16"
              height="16"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              viewBox="0 0 24 24"
            >
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
            SIGN IN
          </button>
          <button className="download-btn">DOWNLOAD</button>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="navbar-bottom">
        <div className="search-wrap">
          <svg
            width="16"
            height="16"
            fill="none"
            stroke="#aaa"
            strokeWidth="1.5"
            viewBox="0 0 24 24"
          >
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            type="text"
            placeholder="Search Store"
            value={searchVal}
            onChange={(e) => setSearchVal(e.target.value)}
          />
        </div>
        <div className="bottom-nav-links">
          <Link href="/" className="bottom-nav-link active">
            Discover
          </Link>
          <Link href="/games" className="bottom-nav-link">
            Browse
          </Link>
          <Link href="#" className="bottom-nav-link">
            News
          </Link>
        </div>
      </div>
    </nav>
  );
}
