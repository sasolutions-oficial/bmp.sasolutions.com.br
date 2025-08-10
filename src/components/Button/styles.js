const base = "p-[0.5rem] cursor-pointer rounded disabled:cursor-default w-full";

export const variants = {
  primary: `${base} bg-blue-400 text-white enabled:hover:bg-blue-500 disabled:bg-neutral-400`,
  secondary: `${base} border border-blue-500 text-blue-800 enabled:hover:bg-blue-500 enabled:hover:text-white disabled:border-neutral-500 disabled:bg-neutral-200 disabled:text-neutral-400`,
  tertiary: `${base} text-blue-800 enabled:hover:bg-blue-200 disabled:bg-neutral-200`,
};
