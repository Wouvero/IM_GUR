import "./Hero.css"
import {useEffect, useState} from "react";

const messages = [
    "You deserve to smile today.",
    "You're breathtaking!",
    "I gave her my heart, she gave me a meme.",
    "The dankest memes, or your money back!",
    "The center of a donut is 100% fat free.",
    "Edward Macaroni Fork.",
    "The stuff you’ll see everywhere else tomorrow.",
    "The longest recorded flight of a chicken is thirteen seconds.",
    "Only the finest 100% organic, locally sourced memes and GIFs."
];

function Hero() {
    const [welcomeMessage, setWelcomeMessage] = useState("")

    useEffect(() => {
        const generatedWelcomeMessage = messages[Math.floor(Math.random() * messages.length)]
        setWelcomeMessage(generatedWelcomeMessage)
    }, [])

    return (
        <section className="hero">
            {/* Welcome message */}
            <div className="hero-content">
                <h1 className="welcome-message">
                    {welcomeMessage}
                </h1>
            </div>
        </section>
    )
}

export default Hero