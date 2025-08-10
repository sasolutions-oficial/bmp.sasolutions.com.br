export const styles = {
  board: {
    container: "flex flex-col p-[1rem] items-center justify-center",
    cellContainer: "flex w-full justify-center",
  },
  buttonActions: {
    container:
      "flex flex-col md:flex-row gap-[1rem] w-full max-w-[60rem] justify-center items-center mx-[auto]",
  },
  championModal: {
    content:
      "bg-[radial-gradient(circle,rgba(238,174,202,1)_0%,rgba(148,187,233,1)_100%)] rounded-[1rem] p-[1rem] flex flex-col gap-[1rem]",
    h2: "text-[3rem] md:text-[4rem] text-center text-cyan-500",
    name: "text-[3rem] text-center text-indigo-500 font-[600]",
    result: "text-center text-[2.5rem] text-indigo-500",
  },
  configModal: {
    content: "rounded-[1rem] p-[1rem] flex flex-col gap-[1rem] bg-sky-600",
    h1: "text-[2rem] font-[600] text-blue-100",
    description: "font-[500] text-blue-50",
    h2: "text-blue-50 mb-[1rem]",
    inputContainer: {
      container: "flex flex-col sm:flex-row gap-[1rem] w-full",
      border: "border border-sky-100 p-[0.5rem] w-full",
    },
    inputColorContainer: "flex justify-around",
    appearanceContainer: "flex flex-col sm:flex-row gap-[1rem]",
  },
  counterDown: {
    container: "bg-sky-100 p-[1rem] border border-neutral-400 rounded",
    name: "text-[2rem] text-red-500 text-center block",
    message: "text-[1.5rem]",
    timer: "text-center text-[2rem]",
  },
  counterDownContainer: "flex flex-col items-center",
  drawCard: {
    container:
      "bg-neutral-200 rounded p-[1rem] flex flex-row md:flex-col items-center justify-between gap-[0.5rem] w-full max-w-[20rem]",
    text: "text-center text-[1.75rem]",
    draws: "text-center text-[3rem]",
  },
  drawModal: {
    content:
      "bg-[radial-gradient(circle,rgba(238,174,202,1)_0%,rgba(148,187,233,1)_100%)] rounded-[1rem] p-[1rem]",
    h2: "text-[3rem] md:text-[4rem] text-center text-cyan-500",
    message: "text-center text-[2.5rem] text-indigo-500",
  },
  scoreCard: {
    container:
      "bg-neutral-200 rounded p-[1rem] flex flex-row md:flex-col items-center justify-between gap-[0.5rem] w-full max-w-[20rem]",
    nameContainer: "flex gap-[1rem]",
    icon: "rounded-full border p-[0.5rem]",
    name: "text-center",
    message: "text-[1.5rem]",
    victories: "text-center text-[3rem]",
  },
  scoreContainer:
    "flex flex-col md:flex-row justify-center items-center gap-[1rem]",
  victoryModal: {
    content:
      "bg-[radial-gradient(circle,rgba(238,174,202,1)_0%,rgba(148,187,233,1)_100%)] rounded-[1rem] p-[1rem]",
    h2: "text-[3rem] md:text-[4rem] text-center text-cyan-500",
    winner: "text-center text-[3rem] text-blue-500",
    message: "text-center text-[2.5rem] text-indigo-500",
  },
};
