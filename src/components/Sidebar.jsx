import { ChevronFirst, ChevronLast, MoreVertical } from "lucide-react";
import React, { createContext, useState } from "react";
import logo from "../assets/logo.svg";
import logo2 from "../assets/logo2.svg";

export const SidebarContext = createContext(null);
export default function Sidebar({ children }) {
  const [expanded, setExpanded] = useState(true);
  return (
    <aside className="h-screen">
      <nav
        className={`h-full flex flex-col bg-white shadow-sm border-r
    transition-all duration-300
    ${expanded ? "w-52" : "w-16"}
  `}
      >
        <div className="p-4 pb-2 flex justify-between items-center ">
          <img
            src={logo}
            alt=""
            className={`overflow-hidden transition-all ${
              expanded ? "w-32" : "w-0"
            }`}
          />
          <button
            onClick={() => setExpanded((curr) => !curr)}
            className="p-1.5 rounded-lg bg-gray-50 hover:bg-gray-100 cursor-pointer"
          >
            {expanded ? <ChevronFirst /> : <ChevronLast />}
          </button>
        </div>

        <SidebarContext.Provider value={{ expanded }}>
          <ul className="flex-1 px-3">{children}</ul>
        </SidebarContext.Provider>

        <div className="border-t flex p-3">
          <img src={logo2} alt="" className="w-10 h-10 rounded-md" />
          <div
            className={`flex justify-between  overflow-hidden transition-all items-center ${
              expanded ? "w-32 ml-3" : "w-0"
            }`}
          >
            <div className="leading-4">
              <h4 className="font-semibold">John Doe</h4>
              <span className="text-xs text-gray-600 ">johndoe@gmail.com</span>
            </div>
            <MoreVertical size={20} />
          </div>
        </div>
      </nav>
    </aside>
  );
}
