export const PrimaryButton = ({ buttonName, onClick, className = "" }) => {
  return (
    <button
      className={`bg-[var(--green)] text-[var(--white)] px-4 py-2 font-bold text-center border-2 border-[var(--green)] hover:bg-[var(--white)] hover:text-[var(--green)] active:scale-95 active:bg-transparent active:text-[var(--green)] cursor-pointer sm:transition-all sm:duration-300 ease-in-out rounded-full
        ${className} 
      `}
      onClick={onClick}
    >
      {buttonName}
    </button>
  );
};


export const SecondaryButton = ({ buttonName, onClick, className = "" }) => {
  return (
    <button
      className={`bg-[var(--black)] text-[var(--white)] px-4 py-2 font-bold text-center border-2 border-[var(--black)] hover:bg-[var(--white)] hover:text-[var(--black)] active:scale-95 active:bg-transparent active:text-[var(--black)] cursor-pointer sm:transition-all sm:duration-300 ease-in-out rounded-full
        ${className} 
      `}
      onClick={onClick}
    >
      {buttonName}
    </button>
  );
};
