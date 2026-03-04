import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import logo from "../assets/logo11.png";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
    
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 transition-colors duration-300"
      dir="rtl"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          <div
            className="flex-shrink-0 cursor-pointer flex items-center gap-0"
            onClick={() => navigate("/")}
          >
            <img
              src={logo}
              alt="Micro Masr Logo"
              className="w-28 h-28 rounded-lg object-contain ml-0 "
            />
            <h1
              className="text-[#ffffff] font-extrabold text-xl tracking-wide "
              style={{ fontFamily: "'Cascadia Mono', monospace" }}
            >
              MicroMasr
            </h1>
          </div>

          {/* Menu Button */}
          <div className="flex items-center gap-">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-md font-bold text-[#4A7554] hover:bg-gray-100 transition-colors"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
              <span>القائمة</span>
            </button>
          </div>
        </div>

        {/* Dropdown Links */}
        {isOpen && (
          <div className="absolute top-13 left-0 w-full bg-white shadow-md z-50">
            <div className="flex flex-col space-y-2 p-4">
              <button
                onClick={() => {
                  navigate("/about");
                  setIsOpen(false);
                }}
                className="text-right px-4 py-2 hover:bg-gray-100 rounded-lg font-bold"
              >
                من نحن
              </button>
              <button
                onClick={() => {
                  navigate("/services");
                  setIsOpen(false);
                }}
                className="text-right px-4 py-2 hover:bg-gray-100 rounded-lg font-bold"
              >
                خدماتنا
              </button>
              <button
                onClick={() => {
                  navigate("/contact");
                  setIsOpen(false);
                }}
                className="text-right px-4 py-2 hover:bg-gray-100 rounded-lg font-bold"
              >
                تواصل معنا
              </button>
              <button
                onClick={() => navigate("/register")}
                className="px-4 py-2 bg-[#4A7554] text-white rounded-lg hover:bg-[#5F8A61] transition-colors shadow-md font-bold"
              >
                إنشاء حساب
              </button>
              <button
                onClick={() => navigate("/login")}
                className="px-4 py-2 text-[#4A7554] hover:bg-[#F2EEE3] rounded-lg transition-colors font-bold"
              >
                تسجيل الدخول
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}