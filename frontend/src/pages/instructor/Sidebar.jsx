import HomeIcon from "@mui/icons-material/Home";
import SettingsIcon from "@mui/icons-material/Settings";
import ArchiveIcon from "@mui/icons-material/Archive";
import AssignmentIcon from "@mui/icons-material/Assignment";
import { useNavigate, useLocation } from "react-router-dom";

function Sidebar({ isOpen, onClose }) {
  const navigate = useNavigate();
  const location = useLocation();

  const links = [
    { name: "Home", 
      icon: <HomeIcon fontSize="large" />, 
      path: "/instructor/dashboard" },
    {
      name: "Content Management",
      icon: <AssignmentIcon fontSize="large" />,
      path: "/instructor/contentmanagement",
    },
    {
      name: "Archived",
      icon: <ArchiveIcon fontSize="large" />,
      path: "/instructor/archived",
    },
    {
      name: "Settings",
      icon: <SettingsIcon fontSize="large" />,
      path: "/setting",
    },
  ];

  return (
    <>
      {isOpen && (
        <div
          onClick={onClose}
          className="md:hidden fixed inset-0 z-40 transition-opacity duration-300 backdrop-blur-sm"
          style={{
            backgroundColor: "rgba(0, 0, 0, 0.5)",
          }}
        ></div>
      )}

      <aside
        className={`h-screen w-72 bg-[#F6F8FA] border-r shadow-lg md:flex md:flex-col ${
          isOpen ? "fixed top-0 left-0 z-50" : "hidden md:flex"
        } transition-all duration-300 ease-in-out`}
      >
        {/* Header Section */}
        <div className="mt-16 px-4 py-6 text-center border-b">
          <h2 className="text-2xl font-bold text-blue-600">Menu</h2>
          <p className="text-sm text-gray-500 mt-1">Instructor</p>
        </div>

        {/* Menu Items */}
        <div className="flex flex-col p-4 space-y-4 flex-1">
          {links.map((link) => {
            const isActive = location.pathname === link.path;
            return (
              <button
                key={link.name}
                onClick={() => {
                  navigate(link.path);
                  onClose?.();
                }}
                className={`
                  flex items-center gap-4 p-3 rounded-lg transition-all duration-200
                  ${
                    isActive
                      ? "bg-blue-50 text-blue-600"
                      : "text-gray-700 hover:bg-blue-100 hover:text-blue-600"
                  }
                `}
              >
                <div
                  className={isActive ? "text-blue-600" : "text-gray-700"}
                >
                  {link.icon}
                </div>
                <span className="text-lg font-medium">{link.name}</span>
              </button>
            );
          })}
        </div>

        {/* Footer Section */}
        <div className="px-4 py-6 text-center border-t">
          <p className="text-xs text-gray-500">© 2025 VirtuLab</p>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;
