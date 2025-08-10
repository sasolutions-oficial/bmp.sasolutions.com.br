import { useEffect, useState } from "react";

export const useCountDown = (initialTime = 10) => {
  const [timeLeft, setTimeLeft] = useState(initialTime);
  const [isRunning, setIsRunning] = useState(false);
  const [isFinish, setIsFinish] = useState(false);

  useEffect(() => {
    let timer;
    if (isRunning && timeLeft > 0) {
      timer = setInterval(() => {
        setTimeLeft((prevTimeLeft) => prevTimeLeft - 1);
      }, 1100);
    }

    return () => clearInterval(timer);
  }, [isRunning, timeLeft, isFinish]);

  useEffect(() => {
    if (timeLeft < 1) {
      setTimeout(() => {
        setIsFinish(true);
      }, 1100);
    }
  }, [timeLeft]);

  const start = () => {
    setIsRunning(true);
    setIsFinish(false);
  };
  const pause = () => setIsRunning(false);
  const reset = () => {
    setTimeLeft(initialTime);
    setIsRunning(false);
    setIsFinish(false);
  };

  return { timeLeft, isRunning, isFinish, start, pause, reset };
};
