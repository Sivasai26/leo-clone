import React from "react";
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import "./Hero.css";

export default function Hero() {
  const clients = ["Travel XP", "Sony", "BMW", "P&G", "Unilever","TATA","TIKONA","LAKME","ICICI PRUDENTIAL","STAR","COLGATE","YES BANK","RELIANCE","TAX2WIN","CAPITAL FIRST","HUGGIES","MAHINDRA HAPPINEST","SAHARA INDIA PARIWAR"];

  return (
    <>
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-left">
          <h1 className="hero-headline">
            At the intersection of art, technology, and business
          </h1>
          <p className="hero-subtext">
            We create design solutions geared toward business success. Since 2012,
            we have been global leaders in design technology, helping brands like Travel XP,
            Sony, BMW, P&G, and Unilever grow through innovative design and digital marketing.
          </p>

          <div className="hero-buttons">
            <button className="primary-btn">Get Started</button>
            <button className="secondary-btn">Learn More</button>
          </div>

          <h3 className="clients-heading">Clients</h3>
          <div className="clients-marquee">
            <div className="marquee-track">
              {clients.map((client, index) => (
                <span className="marquee-item" key={index}>
                  {client}
                </span>
              ))}
              {clients.map((client, index) => (
                <span className="marquee-item" key={index + clients.length}>
                  {client}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="hero-right">
          <img
            src="/assets/leologo.png"
            alt=" "
            className="hero-img"
          />
          <div className="floating-shape shape1"></div>
          <div className="floating-shape shape2"></div>
          <div className="floating-shape shape3"></div>
        </div>
      </section>

      {/* Footer Section */}
      <footer className="footer">
        <div className="footer-row">
          <div className="footer-column">
            <h2 className="footer-logo">Leo Studio</h2>
            <div className="footer-socials">
              <FaFacebookF />
              <FaTwitter />
              <FaInstagram />
              <FaLinkedinIn />
            </div>
            <p className="footer-copy">© Leo9Studio. All rights reserved 2025.</p>
          </div>

          <div className="footer-column">
            <h3>Services</h3>
            <ul>
              <li>Design</li>
              <li>Technology</li>
              <li>Neuromarketing</li>
              <li>Digital Marketing</li>
            </ul>
          </div>

          <div className="footer-column">
            <h3>About</h3>
            <ul>
              <li>About Us</li>
              <li>Team</li>
              <li>Career</li>
              <li>Clients</li>
            </ul>
          </div>

          <div className="footer-column">
            <h3>Quick Links</h3>
            <ul>
              <li>Work</li>
              <li>Blog</li>
              <li>Reach Us</li>
              <li>Site Map</li>
            </ul>
          </div>
        </div>
      </footer>
    </>
  );
}
