import React from "react";
import { useSelector } from "react-redux";

function Horizontalbar({ uppertext  }) {

    const bardata = useSelector((state)=> (state.horizontalbar))

  return (
     <div className="w-full  rounded-xl bg-blue-50 lg:p-4 p-1 px-2 shadow">
      <div className="flex justify-between items-center mb-2 ">
        <h2 className="text-sm font-medium text-gray-700">
          {uppertext}
        </h2>
        <span className="text-sm font-semibold text-blue-600">
          {bardata.value}%
        </span>
      </div>

      <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
        <div
          className="h-3 bg-gradient-to-r from-blue-500 to-green-500"
          style={{ width: `${bardata.value}%` }}
        ></div>
      </div>

      <p className="mt-2 text-[10px] lg:text-xs text-gray-600">
        11 månader kvar • Behöver 7,00,000 kr/mån för att nå
        målet
      </p>
    </div>
  );
}

export default Horizontalbar;
