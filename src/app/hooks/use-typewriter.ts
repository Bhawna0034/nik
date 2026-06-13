import { useState, useEffect } from "react";

export function useTypewriter(
  text: string,
  speed: number = 50,
  startDelay: number = 0,
) {
  const [displayedText, setDisplayedText] = useState("");
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    let index = 0;
    let timeout: NodeJS.Timeout;

    const type = () => {
      if (index < text.length) {
        setDisplayedText(text.substring(0, index + 1));
        index++;
        timeout = setTimeout(type, speed);
      } else {
        setIsComplete(true);
      }
    };

    const startTimeout = setTimeout(type, startDelay);

    return () => {
      clearTimeout(timeout);
      clearTimeout(startTimeout);
    };
  }, [text, speed, startDelay]);

  return { displayedText, isComplete };
}
