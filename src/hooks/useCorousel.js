import { useRef, useState } from "react";




const useCorousel = size => {
    const [index, setindex] = useState(0);
    const corouselRef = useRef(null);


    const handelnext = () => {
        if(!corouselRef.current) return;

        const itemwidth = corouselRef.current.offsetWidth / 6
        const maxindex = size - 3
        if(index < maxindex) {
            setindex(prev => prev + 1);
            corouselRef.current.style.transform = `translateX(-${(index + 1) * itemwidth}px)`;
        }
    };

    const handelprev = () => {
        if(!corouselRef.current) return;

        const itemwidth = corouselRef.current.offsetWidth / 6
        if(index > 0) {
            setindex(prev => prev - 1);
            corouselRef.current.style.transform = `translateX(-${(index - 1) * itemwidth}px)`;
        }
    };

    return {
        handelnext, handelprev, corouselRef
    };
};

export default useCorousel;