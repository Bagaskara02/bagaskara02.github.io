import { useState, useEffect } from "react";

const NavBar = () => {
  const [active, setActive] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 150) {
        setActive(true);
      } else {
        setActive(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <div className={`fixed left-0 right-0 z-50 transition-all duration-500 ease-in-out ${active ? "top-0 bg-white/95 backdrop-blur-md shadow-sm py-4" : "top-0 md:top-4 bg-transparent py-6"}`}>
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
        <div className="logo relative z-50">
          <h1 className={`text-3xl font-bold transition-colors duration-300 ${active ? "text-gray-900" : "text-gray-900"}`}>
            Portofolio.
          </h1>
        </div>

        {/* Mobile menu button */}
        <button 
          className="md:hidden relative z-50 p-2 text-gray-700"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          <i className={`ri-${mobileMenuOpen ? 'close' : 'menu'}-line ri-xl`}></i>
        </button>

        {/* Desktop Menu */}
        <ul className="hidden md:flex items-center gap-10">
          <li>
            <a href="#home" className="text-lg font-medium text-gray-800 hover:text-[#0057FF] transition-colors relative after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-0.5 after:bg-[#0057FF] after:transition-all hover:after:w-full">
              Home
            </a>
          </li>
          <li>
            <a href="#about" className="text-lg font-medium text-gray-800 hover:text-[#0057FF] transition-colors relative after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-0.5 after:bg-[#0057FF] after:transition-all hover:after:w-full">
              About
            </a>
          </li>
          <li>
            <a href="#project" className="text-lg font-medium text-gray-800 hover:text-[#0057FF] transition-colors relative after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-0.5 after:bg-[#0057FF] after:transition-all hover:after:w-full">
              Project
            </a>
          </li>
          
          {/* Dropdown Website */}
          <li 
            className="relative"
            onMouseEnter={() => setDropdownOpen(true)}
            onMouseLeave={() => setDropdownOpen(false)}
          >
            <button className="text-lg font-medium text-gray-800 hover:text-[#0057FF] flex items-center gap-1 transition-colors">
              Website 
              <i className={`ri-arrow-down-s-line transition-transform duration-300 ${dropdownOpen ? "rotate-180" : ""}`}></i>
            </button>
            
            {/* Dropdown Menu */}
            <div className={`absolute left-0 mt-4 w-56 bg-white border border-gray-100 rounded-xl shadow-xl transition-all duration-300 origin-top-left ${dropdownOpen ? "opacity-100 visible scale-100 translate-y-0" : "opacity-0 invisible scale-95 -translate-y-2"}`}>
              <ul className="py-3 px-2 flex flex-col gap-1">
                <li>
                  <a href="#" className="block px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-blue-50 hover:text-[#0057FF] rounded-lg transition-colors">
                    Project Kosong 1
                  </a>
                </li>
                <li>
                  <a href="#" className="block px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-blue-50 hover:text-[#0057FF] rounded-lg transition-colors">
                    Project Kosong 2
                  </a>
                </li>
              </ul>
            </div>
          </li>
          
          <li>
            <a href="#contact" className="text-lg font-medium text-gray-800 hover:text-[#0057FF] transition-colors relative after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-0.5 after:bg-[#0057FF] after:transition-all hover:after:w-full">
              Contact
            </a>
          </li>
        </ul>

        {/* Mobile Menu Overlay */}
        <div className={`md:hidden fixed inset-0 bg-white z-40 flex flex-col items-center justify-center transition-all duration-500 ease-in-out ${mobileMenuOpen ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-full pointer-events-none"}`}>
          <ul className="flex flex-col items-center gap-8">
            <li><a href="#home" onClick={() => setMobileMenuOpen(false)} className="text-2xl font-semibold text-gray-900 hover:text-[#0057FF]">Home</a></li>
            <li><a href="#about" onClick={() => setMobileMenuOpen(false)} className="text-2xl font-semibold text-gray-900 hover:text-[#0057FF]">About</a></li>
            <li><a href="#project" onClick={() => setMobileMenuOpen(false)} className="text-2xl font-semibold text-gray-900 hover:text-[#0057FF]">Project</a></li>
            <li><a href="#contact" onClick={() => setMobileMenuOpen(false)} className="text-2xl font-semibold text-gray-900 hover:text-[#0057FF]">Contact</a></li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default NavBar;
