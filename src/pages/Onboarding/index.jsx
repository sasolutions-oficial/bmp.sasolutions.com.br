import { playerType } from "../../constants";
import { Onboarding as OnboardingComp } from "./components";
import { useController } from "./useController";

export const Onboarding = () => {
  const {
    nameOfPlayerOne,
    secondPlayer,
    firstPlayerError,
    secondPlayerError,
    isSubmitted,
    onSelectedPlayer,
    onFirstPlayerChange,
    onSecondPlayerChange,
    onSubmit,
    disabledPlayerButton,
    playerToStartGame,
  } = useController();

  return (
    <OnboardingComp.Root onSubmit={onSubmit}>
      <OnboardingComp.Container>
        <OnboardingComp.Logo />
        <OnboardingComp.Headline />
        <OnboardingComp.FirstPlayer
          value={nameOfPlayerOne}
          onFirstPlayerChange={onFirstPlayerChange}
          errorMessage={firstPlayerError}
        />
        <OnboardingComp.SecondPlayer
          value={secondPlayer}
          onSecondPlayerChange={onSecondPlayerChange}
          errorMessage={secondPlayerError}
        />
        <OnboardingComp.WhoStartGame
          isSubmitted={isSubmitted}
          selectedPlayer={playerToStartGame?.name}
        >
          <OnboardingComp.PlayerButton
            playerType={playerType.CROSS}
            playerName={nameOfPlayerOne}
            selectedPiece={playerToStartGame?.piece}
            onSelectedPlayer={() =>
              onSelectedPlayer(nameOfPlayerOne, playerType.CROSS)
            }
            disabled={disabledPlayerButton}
          />
          <OnboardingComp.PlayerButton
            playerType={playerType.NOUGHT}
            playerName={secondPlayer}
            selectedPiece={playerToStartGame?.piece}
            onSelectedPlayer={() =>
              onSelectedPlayer(secondPlayer, playerType.NOUGHT)
            }
            disabled={disabledPlayerButton}
          />
        </OnboardingComp.WhoStartGame>
        <OnboardingComp.StartGame />
      </OnboardingComp.Container>
    </OnboardingComp.Root>
  );
};
