import React, { useEffect, useRef } from "react";
import confetti from "canvas-confetti";

const ThanksComponent: React.FC = () => {
    const titleRef = useRef<HTMLHeadingElement>(null);

    useEffect(() => {
        // Initial confetti burst on mount
        confetti({
            particleCount: 100,
            spread: 100,
            origin: { x: 0.5, y: 1 },
        });
    }, []);

    const handleMouseEnter = () => {
        confetti({
            particleCount: 100,
            spread: 100,
            origin: { x: 0.5, y: 1 },
        });
    };

    return (
        <>
            <style>{`
        @import url(https://fonts.googleapis.com/css?family=Righteous);
        
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }
        
        .thanks-container {
          height: 100vh;
          width: 100vw;
          text-align: center;
          background-color: #222222;
          overflow: hidden;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        
        .thanks-title {
          color: white;
          font-family: 'Righteous', serif;
          font-size: 5em;
          text-shadow: .03em .03em 0 rgb(24,25,26);
          position: relative;
          cursor: pointer;
        }
        
        .thanks-title::after {
          content: attr(data-shadow);
          position: absolute;
          top: .06em;
          left: .06em;
          z-index: -1;
          text-shadow: none;
          background-image: linear-gradient(
            45deg,
            transparent 45%,
            hsla(48,20%,90%,1) 45%,
            hsla(48,20%,90%,1) 55%,
            transparent 0
          );
          background-size: .05em .05em;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          animation: shad-anim 15s linear infinite;
        }
        
        @keyframes shad-anim {
          0% { background-position: 0 0; }
          100% { background-position: 100% -100%; }
        }
      `}</style>

            <div className="thanks-container">
                <h1
                    ref={titleRef}
                    className="thanks-title"
                    data-shadow="Thanks!"
                    onMouseEnter={handleMouseEnter}
                >
                    Thanks!
                </h1>
            </div>
        </>
    );
};

export default ThanksComponent;
