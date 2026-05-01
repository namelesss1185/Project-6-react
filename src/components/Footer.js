import React from 'react';
import { FaFacebookF  } from "react-icons/fa";
import { FaArrowLeft } from "react-icons/fa";
import { FaArrowRight } from "react-icons/fa";
import { FaArrowAltCircleRight } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaLinkedinIn } from "react-icons/fa";
import { FaGithub } from "react-icons/fa";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="portfolio-footer">
      <div className="footer-container">
        
        {/* Logo / Brand */}
        <div 
          className="footer-logo"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          Portfolio
        </div>

        {/* Social Media Icons */}
        <div className="navbar_social foter">
                        <ul>
                            <li className="nav_icons"><FaLinkedinIn/></li>
                            <li className="nav_icons"><FaFacebookF/></li>
                            <li className="nav_icons"><FaInstagram/></li>
                            <li className="nav_icons"><FaGithub/></li>
                        </ul>
                    </div>

        {/* Copyright */}
        <div className="footer-copyright">
          <p>
            © Copyrights {currentYear} — All Rights Reserved By Ahmed
          </p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;