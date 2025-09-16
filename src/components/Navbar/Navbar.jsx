import React from "react";
import Navbtn from "./Navbtn";

const Navbar = () => {
  return (
    <div className="bg-white w-full h-2/15 lg:py-4 pt-3  flex justify-center items-center ">
      <div className=" bg-white lg:flex sm:w-9/10   w-full lg:w-8/10  justify-between items-center">
        <div className="lg:w-1/2 flex justify-center lg:justify-start items-center gap-[10px]">
          <div className="bg-[#2363ED] py-1 lg:py-2 sm:text-[15px]  rounded-[25%] text-white font-extrabold">
            CRM
          </div>
          <div className="font-bold lg:text-[22px]">Komplett CRM System</div>
        </div>
        <div className="lg:w-1/2 flex justify-between  my-2 gap-[5px] lg:gap-[15px] px-3">
          <div className=" flex gap-[8px] justify-center items-center rounded-[5px]">
            <label className="lg:text-[15px] text-[10px]" htmlFor=""> Saijare</label>
            <select
              className="lg:text-[15px] text-[10px] outline-0 border-black border-1 rounded-[2px] lg:rounded-[4px]"
              name=""
              id=""
            >
              <option className="lg:text-[15px] text-[10px]" value="">
                {"Alla Saijare"}
              </option>
            </select>
          </div>
          <div className="flex gap-[5px] lg:gap-[10px]">
            <Navbtn name="+ Ny Affar" bgcolor="bg-[#2363ED]" />
            <Navbtn name="+ Ny Artikel" bgcolor="bg-[#14A441]" />
            <Navbtn name="+ Ny Kund" bgcolor="bg-[#9630EF]" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
