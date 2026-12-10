
import { useEffect, useRef, useState } from "react";

const useScrollReveal = (scrollRef, threshold = 0.3) => {
    const ref = useRef(null);
    const [show, setShow] = useState(false);

    useEffect(() => {
        const element = ref.current;

        if (!element) return;

        const container = scrollRef?.current || null;

        const observer = new IntersectionObserver(
            ([entry]) => {
                // Re-trigger every time
                setShow(entry.isIntersecting);
            },
            {
                threshold,
                root: container,
            }
        );

        observer.observe(element);

        return () => {
            observer.unobserve(element);
            observer.disconnect();
        };
    }, [scrollRef, threshold]);

    return { ref, show };
};

export default useScrollReveal;
