import React from "react";
import { useSelector } from "react-redux";

function Displayamount({ id, textcolor, bgcolor, bulletcolor, uppername }) {
  const amount = useSelector((state) =>
    state.display.amounts.find((a) => a.id === id)?.value
  );

  return (
    <div className={`flex ${bgcolor} items-center rounded-xl lg:p-4 p-1 w-full shadow`}>
      <div className={`${bulletcolor} w-[15px] h-[15px] rounded-full mr-3`} />
      <div>
        <p className="text-sm text-gray-600">{uppername}</p>
        <h2 className={`${textcolor} font-bold lg:text-[20px]`}>
          {amount}
        </h2>
      </div>
    </div>
  );
}

export default Displayamount;
