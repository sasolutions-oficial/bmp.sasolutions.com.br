const bases = {
  root: "flex flex-col justify-center items-center h-[100vh]",
  headline: "font-bold text-sky-100",
  playerButton:
    "bg-white p-[0.5rem] w-full rounded cursor-pointer border border-white disabled:bg-neutral-200 disabled:text-neutral-500",
};

export const styles = {
  root: `${bases.root} bg-[linear-gradient(105deg,rgba(88,202,255,1)_0%,rgba(166,100,250,1)_100%)]`,
  container:
    "bg-blue-300 p-[1rem] flex flex-col gap-[1rem] m-[1rem] rounded-[0.25rem]",
  headline: {
    display: `${bases.headline} text-[14px] text-[1.5rem]`,
    description: `${bases.headline}`,
  },
  playerButton: {
    base: bases.playerButton,
    selectedPiece: "border !border-blue-500 !bg-blue-100",
  },
  whoStartGame: {
    display: "text-neutral-700 mb-[0.5rem]",
    children: "flex gap-[1rem]",
  },
};
