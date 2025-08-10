export const styles = {
  container: "relative",
  hiddenInput: "hidden peer",
  hamburger: {
    container: "cursor-pointer p-2 inline-block relative z-20",
    content:
      "w-[1.5rem] h-[2px] bg-white transition-all duration-300 ease-in-out",
    line1:
      "mb-1.5 peer-checked:rotate-45 peer-checked:absolute peer-checked:top-2.5 peer-checked:mb-0",
    line2: "mb-1.5 peer-checked:opacity-0 peer-checked:mb-0",
    line3: "peer-checked:-rotate-45 peer-checked:absolute peer-checked:top-2.5",
  },
  menu: "absolute min-w-[10rem] top-[2.75rem] right-0 bg-white shadow-lg rounded-[0.25rem] p-[0.75rem] hidden opacity-0 scale-95 translate-x-full pointer-events-none peer-checked:block peer-checked:opacity-100 peer-checked:scale-100 peer-checked:translate-x-0 peer-checked:pointer-events-auto transition-all duration-300 ease-in-out sm:translate-x-[50%] sm:peer-checked:translate-x-0",
  list: "space-y-2",
  itemList: "block hover:bg-gray-200 p-[0.25rem] rounded",
};
