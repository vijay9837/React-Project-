
function OptionSelect({name}) {
  return (
    <select
      className=" border-gray-400 border-[1px] rounded-[5px] p-1 outline-0"
      name="navselect"
      id=""
    >
      <option value="">{name}</option>
    </select>
  );
}

export default OptionSelect;
