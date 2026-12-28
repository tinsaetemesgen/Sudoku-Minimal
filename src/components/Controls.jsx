const Controls = ({ onNumber, onErase }) => {
  const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9];

  const buttonClass =
    "h-12 bg-white border border-slate-300 text-slate-800 hover:bg-slate-100 cursor-pointer focus:outline-none";

  return (
    <div className="grid grid-cols-5 gap-2 w-[min(92vw,440px)]">
      {numbers.map((num) => (
        <button
          key={num}
          type="button"
          className={`${buttonClass} text-lg text-sky-700`}
          onClick={() => onNumber(num)}
        >
          {num}
        </button>
      ))}
      <button
        type="button"
        className={`${buttonClass} text-sm`}
        onClick={onErase}
      >
        Erase
      </button>
    </div>
  );
};

export default Controls;
