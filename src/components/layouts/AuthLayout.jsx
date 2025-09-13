const AuthLayout = ({ children }) => {
  return (
    <div className="flex flex-col md:flex-row min-h-screen">
      <div className="w-full md:w-[60vw] flex flex-col items-center justify-center ">
        <div className="flex items-center justify-center ">
          <div className="w-8 h-8 bg-gradient-to-br from-purple-600 to-indigo-600 rounded-lg flex items-center justify-center mr-3">
            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
          </div>
          <h2 className="text-3xl font-medium text-black ">Expense Tracker</h2>
        </div>
        <div className="flex justify-center mt-24">
          {children}
        </div>
      </div>

      <div className="w-full md:w-[40vw] relative overflow-hidden bg-gradient-to-br from-purple-600 via-blue-600 to-indigo-800 flex items-center justify-center">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-32 h-32 border border-white rounded-full"></div>
          <div className="absolute top-32 right-16 w-24 h-24 border border-white rounded-full"></div>
          <div className="absolute bottom-20 left-20 w-20 h-20 border border-white rounded-full"></div>
          <div className="absolute bottom-10 right-10 w-16 h-16 border border-white rounded-full"></div>
        </div>

        {/* Main Content */}
        <div className="relative z-10 text-center text-white px-8">
          <div className="mb-8">
            <h3 className="text-3xl font-bold mb-4">จัดการการเงิน</h3>
            <p className="text-xl opacity-90 mb-6">อย่างง่ายดาย</p>

            {/* Chart Visualization */}
            <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-2xl p-6 mb-6">
              <div className="flex items-end justify-center space-x-3 h-32">
                <div className="flex flex-col items-center">
                  <div className="w-8 bg-yellow-400 rounded-t-sm mb-2" style={{ height: '60px' }}></div>
                  <span className="text-xs opacity-80">Jan</span>
                </div>
                <div className="flex flex-col items-center">
                  <div className="w-8 bg-green-400 rounded-t-sm mb-2" style={{ height: '80px' }}></div>
                  <span className="text-xs opacity-80">Feb</span>
                </div>
                <div className="flex flex-col items-center">
                  <div className="w-8 bg-blue-400 rounded-t-sm mb-2" style={{ height: '45px' }}></div>
                  <span className="text-xs opacity-80">Mar</span>
                </div>
                <div className="flex flex-col items-center">
                  <div className="w-8 bg-purple-400 rounded-t-sm mb-2" style={{ height: '90px' }}></div>
                  <span className="text-xs opacity-80">Apr</span>
                </div>
                <div className="flex flex-col items-center">
                  <div className="w-8 bg-pink-400 rounded-t-sm mb-2" style={{ height: '70px' }}></div>
                  <span className="text-xs opacity-80">May</span>
                </div>
                <div className="flex flex-col items-center">
                  <div className="w-8 bg-indigo-400 rounded-t-sm mb-2" style={{ height: '95px' }}></div>
                  <span className="text-xs opacity-80">Jun</span>
                </div>
              </div>
              <div className="mt-4">
                <p className="text-sm opacity-90">รายจ่ายรายเดือน</p>
              </div>
            </div>

            <p className="text-base opacity-75">ติดตามรายรับ-รายจ่าย วางแผนการเงิน และบรรลุเป้าหมายทางการเงินของคุณ</p>
          </div>

          {/* Feature Icons */}
          <div className="flex justify-center space-x-8 mt-12">
            <div className="text-center">
              <div className="w-12 h-12 bg-white bg-opacity-20 rounded-xl flex items-center justify-center mb-2">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <p className="text-sm opacity-80">วิเคราะห์</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-white bg-opacity-20 rounded-xl flex items-center justify-center mb-2">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
              </div>
              <p className="text-sm opacity-80">เติบโต</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-white bg-opacity-20 rounded-xl flex items-center justify-center mb-2">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.031 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <p className="text-sm opacity-80">ปลอดภัย</p>
            </div>
          </div>
        </div>

        {/* Floating Elements */}
        <div className="absolute top-1/4 right-8 w-2 h-2 bg-white rounded-full opacity-60 animate-pulse"></div>
        <div className="absolute top-1/3 left-12 w-1 h-1 bg-white rounded-full opacity-40"></div>
        <div className="absolute bottom-1/4 right-16 w-1.5 h-1.5 bg-white rounded-full opacity-50 animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>
    </div>
  );
};

export default AuthLayout;