import {useEffect, useState} from "react";
import Navbar from "./Navbar";
import Hero from "./Hero";
import Footer from "./Footer";
import ScrollToTopButton from "./ScrollToTopButton";
import Content from "@pages/HomePage/Content";

function HomePage() {
    const [footerHidden, setFooterHidden] = useState(false);

    useEffect(() => {
        document.title = "Home";

        const footer = document.getElementById("footer");

        function handleScroll() {
            const scrollTop = window.scrollY;

            if (scrollTop === 0) {
                footer?.classList.remove("footer-hidden");
                setFooterHidden(false);
            } else {
                footer?.classList.add("footer-hidden");
                setFooterHidden(true);
            }
        }

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <>
            <Navbar/>
            <Hero/>
            <Content/>
            <Footer/>
            <ScrollToTopButton isVisible={footerHidden}/>
        </>
    )
}

export default HomePage