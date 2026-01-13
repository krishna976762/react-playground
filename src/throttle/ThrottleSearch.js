import React, { useEffect, useState, useRef } from "react";

// 1️⃣ Throttle utility function
function throttle(func, limit) {
  let lastFunc;
  let lastRan;

  return function (...args) {
    // If function has never run, run immediately
    if (!lastRan) {
      func.apply(this, args);
      lastRan = Date.now();
    } else {
      // Clear any pending call
      clearTimeout(lastFunc);

      // Schedule the function to run after remaining time
      lastFunc = setTimeout(() => {
        if (Date.now() - lastRan >= limit) {
          func.apply(this, args);
          lastRan = Date.now();
        }
      }, limit - (Date.now() - lastRan));
    }
  };
}

// 2️⃣ React component
function ScrollTracker() {
  const [scrollY, setScrollY] = useState(0);  // Store scroll position in state
  const throttledScroll = useRef(null);       // Store throttled function

  useEffect(() => {
    // 3️⃣ Create throttled scroll handler
    throttledScroll.current = throttle(() => {
      const currentScroll = window.scrollY;
      setScrollY(currentScroll);             // Update React state (UI)
      console.log("Throttled scroll position:", currentScroll); // For debug
    }, 20000); // Run at most once every 200ms

    // 4️⃣ Attach event listener
    window.addEventListener("scroll", throttledScroll.current);

    // 5️⃣ Cleanup on unmount
    return () => {
      window.removeEventListener("scroll", throttledScroll.current);
    };
  }, []);

  return (
    <div style={{ height: "200vh", padding: 20 }}>
      <h2>Scroll Tracker (Throttled Example)</h2>
      <p>Scroll position: {scrollY}px</p>
      <p>Scroll down to see throttled updates in the console and UI.</p>
    </div>
  );
}

export default ScrollTracker;
