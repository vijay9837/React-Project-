import React from "react";
import { useSelector } from "react-redux";

const Circularbar = () => {

  const barvalue = useSelector((state)=>(state.circularbar.value))
      return (
     <div className="flex flex-col items-center">
      <div
        className="relative flex items-center justify-center w-40 h-40 rounded-full"
        style={{
          background: `conic-gradient(#3B82F6 ${barvalue * 3.6}deg, #E5E7EB 0deg)`,
        }}
      >
        <div className="absolute w-23 h-23 bg-white rounded-full flex flex-col items-center justify-center">
          <span className="font-bold text-lg">{barvalue}%</span>
          <span className="text-gray-500 text-sm">Uppnått</span>
        </div>
      </div>
    </div>
  );
}

export default Circularbar
