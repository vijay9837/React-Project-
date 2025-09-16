import "./App.css"
import Navbar from "./components/Navbar/Navbar"
import Middlenav from "./components/middlenav"
import OptionSelect from "./components/OptionSelect"
import Circularbar from "./components/circularbar"
import Displayamount from "./components/Displayamount"
import Horizontalbar from "./components/Horizontalbar"
import { useSelector } from "react-redux"

function App() {
  const amounts = useSelector((state) => (state.display.amounts))

  return (
    <>
      <div className="bg-[#F3F9FF] flex flex-col  lg:items-center min-h-screen min-w-screen">
        <Navbar />
        <Middlenav />
        <div className="w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="font-bold text-black my-5 text-2xl sm:text-3xl lg:text-[30px] text-center lg:text-left">
            Pipeline Oversikt
          </h1>
          <div className="w-full bg-white rounded-[20px] flex flex-col lg:flex-row shadow-md">
            <div className="lg:w-1/2 border-b lg:border-b-0 lg:border-r border-gray-100">
              <div className="flex flex-col sm:flex-row sm:justify-between items-center p-5 gap-3">
                <h2 className="font-bold text-center sm:text-left">
                  Budget & Uppföljning 2024
                </h2>
                 <select  className="lg:text-[15px] text-[10px] outline-0 border-black border-1 rounded-[2px] lg:rounded-[4px]" name="" id="">
              <option className="lg:text-[15px] text-[10px]" value="">{"Alla Saijare"}</option>
            </select>
              </div>
              <div className="p-6 flex justify-center">
                <Circularbar />
              </div>
            </div>
            <div className="lg:w-1/2 p-5">
              <div className="w-full mx-auto space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {amounts.map((item) => (
                    <Displayamount
                      key={item.id}
                      id={item.id}
                      uppername={item.uppername}
                      textcolor={
                        item.uppername === "Uppnatt"
                          ? "text-[#3E80F5]"
                          : item.uppername === "Kavarvarande"
                          ? "text-[#5D656F]"
                          : item.uppername === "Arsbudget"
                          ? "text-[#21C464]"
                          : "text-[#F97316]"
                      }
                      bgcolor={
                        item.uppername === "Uppnatt"
                          ? "bg-[#EFF6FF]"
                          : item.uppername === "Kavarvarande"
                          ? "bg-[#FAFAFD]"
                          : item.uppername === "Arsbudget"
                          ? "bg-[#F1FEF5]"
                          : "bg-[#FFF6EE]"
                      }
                      bulletcolor={
                        item.uppername === "Uppnatt"
                          ? "bg-[#3E80F5]"
                          : item.uppername === "Kavarvarande"
                          ? "bg-[#9BA3B2]"
                          : item.uppername === "Arsbudget"
                          ? "bg-[#21C464]"
                          : "bg-[#F97316]"
                      }
                    />
                  ))}
                </div>
                <Horizontalbar uppertext="Framsteg mot arsmål" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
