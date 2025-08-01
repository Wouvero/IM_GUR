import "./ScrollToTopButton.css"
import {RiArrowUpDoubleLine} from "react-icons/ri";

function ScrollToTopButton({isVisible}: { isVisible: boolean }) {
    if (!isVisible) return null;

    return (
        <div className="scroll-btn-wrapper">
            <button
                onClick={() => window.scrollTo({top: 0, behavior: "smooth"})}
                className="scroll-btn"
            >
                <div className="scroll-btn-content">
                    <div className="scroll-icon-wrapper">
                        <RiArrowUpDoubleLine size={25}/>
                    </div>
                    <span className="scroll-btn-text">
                        Move to the top
                    </span>
                </div>
            </button>
        </div>
    );
}

export default ScrollToTopButton