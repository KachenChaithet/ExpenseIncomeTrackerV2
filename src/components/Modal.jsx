import { X } from "lucide-react"

const Modal = ({ children, isOpen, onClose, title }) => {
    if (!isOpen) return null

    return (
        <div className="fixed inset-0 z-50 flex justify-center items-center p-4">
            {/* Background overlay with backdrop blur */}
            <div
                className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-all duration-300 ease-out"
                onClick={onClose}
            ></div>

            {/* Modal content with enhanced styling */}
            <div className="relative w-full max-w-2xl max-h-[90vh] transform transition-all duration-300 ease-out scale-100 opacity-100">
                <div className="relative bg-white dark:bg-gray-800 rounded-2xl shadow-2xl border border-gray-100 dark:border-gray-700 overflow-hidden">
                    {/* Header with gradient background */}
                    <div className="flex justify-between items-center p-6 bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-700 dark:to-gray-600 border-b border-gray-200 dark:border-gray-600">
                        <h3 className="text-xl font-bold text-gray-900 dark:text-white tracking-tight">
                            {title}
                        </h3>
                        <button
                            type="button"
                            className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 bg-white dark:bg-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600 rounded-xl p-2.5 transition-all duration-200 ease-in-out shadow-sm hover:shadow-md border border-gray-200 dark:border-gray-600"
                            onClick={onClose}
                        >
                            <X size={20} strokeWidth={2} />
                        </button>
                    </div>

                    {/* Body with better spacing and scrolling */}
                    <div className="p-6 overflow-y-auto max-h-[calc(90vh-120px)] custom-scrollbar text-white">
                        <div className="space-y-4">
                            {children}
                        </div>
                    </div>
                </div>
            </div>


        </div>
    )
}

export default Modal
