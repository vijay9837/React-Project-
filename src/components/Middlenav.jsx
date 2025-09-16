import React, { useState } from "react";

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
      <div className="border-b w-9/10 border-gray-200 my-3 lg:my-6 lg:w-8/10 ">
        <ul className="lg:flex gap-[35px]">
          {navItems.map((item) => (
            <li
              key={item}
              onClick={() => setActive(item)}
              className={`cursor-pointer pb-1 lg:pb-2  
              ${
                active === item
                  ? "text-[#6293EE] border-b-2 border-[#6293EE]"
                  : "text-gray-600 hover:text-[#6293EE]"
              } lg:text-[15px] text-[10px]`}
            >
              {item}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default Middlenav;
