const Box = ({ value, className, onClick }) => {
  return (
    <button type="button" className={className} onClick={onClick}>
      {value !== 0 ? value : ""}
    </button>
  );
};

export default Box;
