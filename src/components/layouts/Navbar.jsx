import { useState } from "react"
import SideMenu from "./SideMenu"
import { Menu, X } from "lucide-react"

const Navbar = ({ activeMenu }) => {
    const [openSideMenu, setOpenSiderMenu] = useState(false)
    return (
        <div className="flex gap-5 bg-white border border-b border-gray-200/50 backdrop-blur-[2px] py-4 px=7 sticky top-0 z-30">
            <button
                className="block lg:hidden text-black"
                onClick={() => {
                    setOpenSiderMenu(!openSideMenu)
                }}
            >
                {openSideMenu ? (
                    <X className="text-2xl" />
                ) : (

                    <Menu className="text-2xl" />
                )}
            </button>
            <h2 className="ml-4 text-lg font-medium text-black">Expense Traker</h2>

            {openSideMenu && (
                <div className="fixed top-[61px] -ml-4 bg-white">
                    <SideMenu activeMenu={activeMenu} />
                </div>
            )}
        </div>
    )
}
export default Navbar