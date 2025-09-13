import { useClerk, UserButton, useUser } from "@clerk/clerk-react";
import { SIDE_MENU_DATA } from "../../utils/date";
import { useNavigate } from "react-router-dom";

const SideMenu = ({ activeMenu }) => {
  const { user, isLoaded, isSignedIn } = useUser();
  const clerk = useClerk();
  const navigate = useNavigate();

  const handleClick = (route) => {
    if (route === "/logout") {
      handleLogout();
      return;
    }
    navigate(route);
  };

  const handleLogout = async () => {
    await clerk.signOut();
    navigate("/login");
  };
  

  return (
    <div className="flex flex-col h-screen bg-white border-r border-gray-200 p-4 ">
      <div className=" pt-4  py-8 flex justify-center">
        <div className="flex  flex-col items-center gap-3">
          <div className="scale-200">

          <UserButton />
          </div>
          {isSignedIn && isLoaded && user && (
            <div>
              <p className="text-1xl font-bold">
                {user.username || "No Name"}
              </p>
            </div>
          )}
        </div>
      </div>
      {/* Navigation Menu */}
      <div className="space-y-2 flex-1">
        {SIDE_MENU_DATA.map((item, index) => {
          const isActive = activeMenu === item.label;
          return (
            <button
              key={index}
              className={`w-full flex items-center gap-4 text-[15px] py-3 px-4 rounded-lg transition-all duration-200 ${isActive
                ? "text-white bg-primary shadow-md"
                : "text-gray-700 hover:bg-gray-50 hover:text-primary"
                }`}
              onClick={() => handleClick(item.path)}
            >
              <item.icon size={20} className="flex-shrink-0" />
              <span className="font-medium">{item.label}</span>
            </button>
          );
        })}
        {/* User Profile Section */}

      </div>



    </div>
  );
};

export default SideMenu;
