import { FaArrowLeft } from "react-icons/fa";
import { FaArrowRight } from "react-icons/fa";
import useCorousel from "../hooks/useCorousel";



const Corousel = ({ children }) => {
    const childs = Array.isArray(children) ? children : [children];
    const { corouselRef, handelnext, handelprev } = useCorousel(childs.length);

    return (
        <div className="corousel_window">
            <button className="corousel_button left" onClick={handelprev}><FaArrowLeft/></button>
            <button className="corousel_button right" onClick={handelnext}><FaArrowRight/></button>
            <div ref={corouselRef} className="corousel_track">
                {childs}
            </div>
        </div>
    );
};

export default Corousel;