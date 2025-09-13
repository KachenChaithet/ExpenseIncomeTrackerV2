const InfoCard = ({ icon, label, value, color }) => {

  return (
    <>
      <div className={`group relative p-6 rounded-2xl shadow-lg hover:shadow-2xl ${color || 'bg-white'} border border-gray-200 hover:border-gray-300 transition-all duration-300 transform hover:-translate-y-2 hover:scale-[1.02] cursor-pointer overflow-hidden`}>

        {/* Background gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-white/50 via-transparent to-gray-50/30 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

        {/* Decorative elements */}
        <div className="absolute -top-2 -right-2 w-16 h-16 bg-gradient-to-br from-blue-400/20 to-purple-400/20 rounded-full blur-xl group-hover:blur-2xl transition-all duration-500"></div>
        <div className="absolute -bottom-4 -left-4 w-20 h-20 bg-gradient-to-br from-pink-400/10 to-orange-400/10 rounded-full blur-2xl"></div>

        <div className="relative z-10">
          <div className="flex items-center space-x-4">
            {icon && (
              <div className="flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center text-2xl shadow-inner group-hover:shadow-lg group-hover:from-blue-50 group-hover:to-purple-50 transition-all duration-300">
                  {icon}
                </div>
              </div>
            )}

            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-neutral-200 mb-2 uppercase tracking-wider group-hover:text-gray-600 transition-colors duration-300">
                {label}
              </p>
              <p className="text-3xl font-bold text-neutral-200 group-hover:text-gray-800 transition-all duration-300 tracking-tight">
                {value}
              </p>

              {/* Animated underline */}
              <div className="mt-3 h-1 w-0 group-hover:w-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full transition-all duration-500 ease-out"></div>
            </div>
          </div>
        </div>

        {/* Shine effect on hover */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out"></div>
        </div>
      </div>

    </>
  );
};




export default InfoCard;