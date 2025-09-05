// src/components/ui/Select.tsx
import React, { useState } from "react"

interface SelectProps {
  children: React.ReactNode
  className?: string
}

interface SelectTriggerProps {
  children: React.ReactNode
  className?: string
}

interface SelectValueProps {
  placeholder?: string
}

interface SelectItemProps {
  value: string
  children: React.ReactNode
}

export const Select: React.FC<SelectProps> = ({ children, className }) => <div className={`relative ${className}`}>{children}</div>
export const SelectTrigger: React.FC<SelectTriggerProps> = ({ children, className }) => (
  <button className={`w-full border border-gray-300 rounded px-3 py-2 text-left ${className}`}>{children}</button>
)
export const SelectValue: React.FC<SelectValueProps> = ({ placeholder }) => <span>{placeholder}</span>
export const SelectContent: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="absolute z-10 mt-1 w-full bg-white border border-gray-300 rounded shadow">{children}</div>
)
export const SelectItem: React.FC<SelectItemProps> = ({ value, children }) => (
  <div className="px-3 py-2 hover:bg-gray-100 cursor-pointer">{children}</div>
)
