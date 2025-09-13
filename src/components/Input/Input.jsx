import React from "react"

const Input = ({ label, type, value, onChange, placeholder }) => {
    const handleKeyDown = (e) => {
    if (type === "number") {
      // อนุญาตเฉพาะตัวเลขและปุ่มควบคุม
      if (
        !/[0-9]/.test(e.key) &&
        e.key !== "Backspace" &&
        e.key !== "Delete" &&
        e.key !== "ArrowLeft" &&
        e.key !== "ArrowRight" &&
        e.key !== "Tab"
      ) {
        e.preventDefault()
      }
    }
  }
    
    
  return (
    <div className="flex flex-col gap-1 mb-4">
      {label && (
        <label className="text-sm font-medium text-neutral-200">{label}</label>
      )}
      <input
        type={type}
        value={value}
        onChange={onChange}
        onKeyDown={handleKeyDown}
        placeholder={placeholder}
        className="px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
    </div>
  )
}

export default Input
