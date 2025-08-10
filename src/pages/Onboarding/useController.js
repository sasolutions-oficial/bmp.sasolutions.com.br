import { useEffect } from "react";
import { validateName } from "../../helpers";
import { useNavigate } from "react-router-dom";
import { useStore } from "../../store/global";
import { useOnboardingStates } from "./states";
import { playerType } from "../../constants";

export const useController = () => {
  const navigate = useNavigate();
  const { nameOfPlayerOne, nameOfPlayerTwo, playerToStartGame, set } = useStore(
    (state) => state
  );
  const {
    firstPlayerError,
    onFirstPlayerError,
    secondPlayerError,
    onSecondPlayerError,
    isSubmitted,
    onSubmitted,
    reset,
  } = useOnboardingStates();

  const disabledPlayerButton =
    !nameOfPlayerOne ||
    !nameOfPlayerTwo ||
    firstPlayerError ||
    secondPlayerError;

  const onSelectedPlayer = (name, piece) => {
    set({
      playerToStartGame: {
        name,
        piece,
      },
      pieceOfPlayerOne: playerType.CROSS,
      pieceOfPlayerTwo: playerType.NOUGHT,
    });
  };
  const onFirstPlayerChange = (e) => {
    const value = e?.target?.value;
    set({ nameOfPlayerOne: value });
    if (isSubmitted) {
      onFirstPlayerError(validateName(value));
    }
  };
  const onSecondPlayerChange = (e) => {
    const value = e?.target?.value;
    set({ nameOfPlayerTwo: value });
    if (isSubmitted) {
      onSecondPlayerError(validateName(value));
    }
  };

  const onSubmit = (e) => {
    onSubmitted(true);
    e.preventDefault();
    const validateFirstPlayer = validateName(nameOfPlayerOne);
    const validateSecondPlayer = validateName(nameOfPlayerTwo);

    onFirstPlayerError(validateFirstPlayer);
    onSecondPlayerError(validateSecondPlayer);

    if (validateFirstPlayer || validateSecondPlayer || !playerToStartGame)
      return;

    navigate("/game", {
      replace: true,
    });
  };

  useEffect(() => {
    return () => reset();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return {
    nameOfPlayerOne,
    secondPlayer: nameOfPlayerTwo,
    firstPlayerError,
    secondPlayerError,
    isSubmitted,
    onSelectedPlayer,
    onFirstPlayerChange,
    onSecondPlayerChange,
    onSubmit,
    disabledPlayerButton,
    playerToStartGame,
  };
};
