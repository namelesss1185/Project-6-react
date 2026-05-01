import Porofolio from '../images/portofolio.png'
import { FaArrowAltCircleRight } from "react-icons/fa";
import { useState, useEffect } from "react";

function Hero(){

    const words = ["React js", "Web Developer", "Frontend Developer"];

    const [text, setText] = useState("");
    const [index, setIndex] = useState(0);
    const [wordIndex, setWordIndex] = useState(0);
    const [isDeleting, setIsDeleting] = useState(false);

    useEffect(() => {
        const currentWord = words[wordIndex];

        let speed = isDeleting ? 50 : 100;

        const timer = setTimeout(() => {

            setText(
                isDeleting
                    ? currentWord.substring(0, index - 1)
                    : currentWord.substring(0, index + 1)
            );

            setIndex(isDeleting ? index - 1 : index + 1);

            if (!isDeleting && index === currentWord.length) {
                setTimeout(() => setIsDeleting(true), 1000);
            }

            else if (isDeleting && index === 0) {
                setIsDeleting(false);
                setWordIndex((prev) => (prev + 1) % words.length);
            }

        }, speed);

        return () => clearTimeout(timer);

    }, [index, isDeleting, wordIndex]);

    return(
        <div className="hero">
            <div className="hero_text">
                <h2 className='hero_title'>
                    Welcome All In My Portfolio
                </h2>

                {}
                <p>
                    Hi! I am Ahmed Salama Elhadad, I am 20 years old and {text}
                    <span className="cursor">|</span>
                </p>

                <span>
                    Hello Everyone I have 8 months of Experience in web development
                </span>

                <h2 className='connect'>
                    Let's Connect <a><FaArrowAltCircleRight/></a>
                </h2>
            </div>
        </div>
    )
}

export default Hero