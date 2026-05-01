import { FaFacebookF  } from "react-icons/fa";
import { FaArrowLeft } from "react-icons/fa";
import { FaArrowRight } from "react-icons/fa";
import { FaArrowAltCircleRight } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaLinkedinIn } from "react-icons/fa";
import { FaGithub } from "react-icons/fa";
import { useState, useEffect } from "react";

function MyNav(){
    const [scrolled, setScrolled] = useState(false);
    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 50) {
                setScrolled(true);
            } else {
                setScrolled(false);
            }
        };

        window.addEventListener("scroll", handleScroll);

        return () => window.removeEventListener("scroll", handleScroll);
    }, []);
    return(
        <div className={`navbar_contain ${scrolled ? "dark" : ""}`}>
            <div className="navbar_title">
                <h2>Portifolio</h2>
            </div>
            <div className="navbar_pages">
                <ul>
                    <li>Home</li>
                    <li>Skills</li>
                    <li>Projects</li>
                </ul>
            </div>
            <div className="navbar_social">
                <ul>
                    <li className="nav_icons"><FaLinkedinIn/></li>
                    <li className="nav_icons"><FaFacebookF/></li>
                    <li className="nav_icons"><FaInstagram/></li>
                    <li className="nav_icons"><FaGithub/></li>
                    <li ><button className="nav_button">Let's Connect</button></li>
                </ul>
            </div>
        </div>
        
    )
}

export default MyNav