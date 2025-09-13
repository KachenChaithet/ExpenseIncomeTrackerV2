import { useUser } from "@clerk/clerk-react"
import Navbar from "./Navbar"
import SideMenu from "./SideMenu"

const DashboardLayout = ({ children, activeMenu }) => {
  const { user, isLoaded, isSignedIn } = useUser()

  // ถ้า Clerk ยังโหลดไม่เสร็จ
  if (!isLoaded) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="flex flex-col items-center space-y-4">
          <div className="animate-spin rounded-full h-12 w-12 border-4 border-primary border-t-transparent"></div>
          <p className="text-gray-600 font-medium">Loading...</p>
        </div>
      </div>
    )
  }

  // ถ้าไม่ได้ login → ส่งไปหน้า login
  if (!isSignedIn) {
    window.location.href = "/login"
    return null
  }

  // ถ้า login แล้ว → render layout
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar */}
      <div className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
        <Navbar activeMenu={activeMenu} />
      </div>

      {/* Main Content */}
      {user && (
        <div className="flex">
          {/* Desktop Sidebar */}
          <div className="hidden lg:block lg:w-64 lg:fixed lg:inset-y-0 lg:pt-16">
            <SideMenu activeMenu={activeMenu} />
          </div>

          {/* Mobile Sidebar Overlay - จะใช้ตอนทำ responsive ต่อ */}
          
          {/* Main Content Area */}
          <div className="flex-1 lg:pl-64">
            <div className="pt-6">
              <main className="px-4 sm:px-6 lg:px-8">
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 min-h-[calc(100vh-8rem)]">
                  <div className="p-6">
                    {children}
                  </div>
                </div>
              </main>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default DashboardLayout