import { signOut } from "firebase/auth";
import React, { useState } from "react";
import { Link } from "react-router-dom";
import styled from "styled-components";
import logo from "../assets/logo.png";
import { firebaseAuth } from "../utils/firebase-config";
import { FaPowerOff, FaSearch } from "react-icons/fa";

export default function Navbar({ isScrolled }) {
  const [showSearch, setShowSearch] = useState(false);
  const [inputHover, setInputHover] = useState(false);

  const links = [
    { name: "Home", link: "/" },
    { name: "TV Shows", link: "/tv" },
    { name: "Movies", link: "/movies" },
    { name: "My List", link: "/mylist" },
  ];

  return (
    <Container className={`${isScrolled ? "scrolled" : ""}`}>
      <div className="navbar">
        <div className="left">
          <img src={logo} alt="Netflix" />
          <ul className="links">
            {links.map(({ name, link }) => (
              <li key={name}>
                <Link to={link}>{name}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="right">
          <div className={`search ${showSearch ? "show-search" : ""}`}>
            <button
              onFocus={() => setShowSearch(true)}
              onBlur={() => {
                if (!inputHover) setShowSearch(false);
              }}
            >
              <FaSearch />
            </button>
            <input
              type="text"
              placeholder="Search"
              onMouseEnter={() => setInputHover(true)}
              onMouseLeave={() => setInputHover(false)}
              onBlur={() => {
                setShowSearch(false);
                setInputHover(false);
              }}
            />
          </div>
          <button className="logout" onClick={() => signOut(firebaseAuth)}>
            <FaPowerOff />
          </button>
        </div>
      </div>
    </Container>
  );
}

const Container = styled.div`
  .scrolled {
    background-color: #000;
  }

  .navbar {
    position: fixed;
    top: 0;
    z-index: 10;
    width: 100%;
    height: 5.5rem;
    padding: 0 3rem;
    display: flex;
    align-items: center;
    justify-content: space-between;
    background-color: rgba(0, 0, 0, 0.8);
    transition: background-color 0.3s ease-in-out;
  }

  .left {
    display: flex;
    align-items: center;
    gap: 2rem;

    img {
      height: 3rem;
    }

    .links {
      list-style: none;
      display: flex;
      gap: 1.5rem;

      li a {
        text-decoration: none;
        color: white;
        font-weight: 500;
        font-size: 1rem;
        transition: color 0.2s;
      }

      li a:hover {
        color: #e50914;
      }
    }
  }

  .right {
    display: flex;
    align-items: center;
    gap: 1.5rem;

    .search {
      display: flex;
      align-items: center;
      gap: 0.4rem;

      button {
        background: transparent;
        border: none;
        cursor: pointer;

        svg {
          color: white;
          font-size: 1.2rem;
        }
      }

      input {
        background: transparent;
        border: none;
        border-bottom: 1px solid white;
        color: white;
        width: 0;
        opacity: 0;
        transition: width 0.3s ease, opacity 0.3s ease;
      }
    }

    .show-search input {
      width: 120px;
      opacity: 1;
      padding: 0.2rem;
    }

    .logout {
      background: transparent;
      border: none;
      cursor: pointer;

      svg {
        font-size: 1.4rem;
        color: #e50914;
      }

      &:hover svg {
        color: white;
        transition: 0.3s;
      }
    }
  }

  @media (max-width: 768px) {
    .left .links {
      display: none;
    }

    .right .search input {
      width: 100px;
    }
  }
`;
