
const Navbtn = ({ name, bgcolor }) => {
  return (
    <button className={`text-white px-1 lg:px-3 font-semibold lg:py-2 py-1 s cursor-pointer rounded-[5px] lg:rounded-[8px] text-[8px] lg:text-[15px] ${bgcolor}`}>
      {name}
    </button>
  );
};

export default Navbtn;

