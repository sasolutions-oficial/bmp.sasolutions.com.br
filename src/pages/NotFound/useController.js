import { useNavigate } from "react-router-dom";
import { useStore } from "../../store/global";

export const useController = () => {
  const navigate = useNavigate();
  const { playerToStartGame } = useStore((state) => state);

  const onBack = () => {
    if (playerToStartGame) {
      navigate("/game", {
        replace: true,
      });
      return;
    }
    navigate("/", {
      replace: true,
    });
  };

  return { onBack };
};
