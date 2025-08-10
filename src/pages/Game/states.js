import { useState } from "react";

export const useGameStates = () => {
  const [isVisibleChampionModal, setIsVisibleChampionModal] = useState(false);
  const [isVisibleDrawModal, setIsVisibleDrawModal] = useState(false);
  const [isVisibleVictoryModal, setIsVisibleVictoryModal] = useState(false);

  const onChampionModalVisible = () => {
    setIsVisibleChampionModal(true);
  };
  const onChampionModalHidden = () => {
    setIsVisibleChampionModal(false);
  };

  const onDrawModalVisible = () => {
    setIsVisibleDrawModal(true);
  };
  const onDrawModalHidden = () => {
    setIsVisibleDrawModal(false);
  };

  const onVictoryModalVisible = () => {
    setIsVisibleVictoryModal(true);
  };
  const onVictoryModalHidden = () => {
    setIsVisibleVictoryModal(false);
  };

  return {
    isVisibleChampionModal,
    onChampionModalVisible,
    onChampionModalHidden,
    isVisibleDrawModal,
    onDrawModalVisible,
    onDrawModalHidden,
    isVisibleVictoryModal,
    onVictoryModalVisible,
    onVictoryModalHidden,
  };
};
