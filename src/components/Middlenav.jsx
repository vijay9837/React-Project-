import React, { useState } from "react";
import { NavLink } from "react-router";

function Middlenav() {
  const [active, setActive] = useState("Pipeline Oversikt");

  const navItems = [
    "Pipeline Oversikt",
    "Affarer & Detaljer",
    "Artiklar",
    "Kunder",
    "SLA hantering",
    "Budget & Uppfoljning",
    "Rapport Center",
  ];

  return (
    <div className="lg:w-full flex justify-center items-center ">
      <div className="border-b w-full  border-gray-200 my-2 lg:my-6 lg:w-8/10 ">
        <ul className=" flex flex-col lg:flex-row sm:flex-row lg:gap-[35px] sm:gap-[15px]">
          {navItems.map((item) => (
            <NavLink
              key={item}
              onClick={() => setActive(item)}
              className={`cursor-pointer ml-3 pb-1 lg:pb-2  
              ${
                active === item
                  ? "text-[#6293EE] border-b-2 border-[#6293EE]"
                  : "text-gray-600 hover:text-[#6293EE]"
              } lg:text-[15px] text-[10px]`}
            >
              {item}
            </NavLink>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default Middlenav;
