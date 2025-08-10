import { useState } from "react";

export const useOnboardingStates = () => {
  const [firstPlayerError, setFirstPlayerError] = useState("");
  const [secondPlayerError, setSecondPlayerError] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const onFirstPlayerError = (error) => setFirstPlayerError(error);
  const onSecondPlayerError = (error) => setSecondPlayerError(error);
  const onSubmitted = (isSubmitted) => setIsSubmitted(isSubmitted);
  const reset = () => {
    setFirstPlayerError("");
    setSecondPlayerError("");
    setIsSubmitted(false);
  };

  return {
    firstPlayerError,
    onFirstPlayerError,
    secondPlayerError,
    onSecondPlayerError,
    isSubmitted,
    onSubmitted,
    reset,
  };
};
