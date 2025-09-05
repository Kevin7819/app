// src/components/ui/Card.tsx
import React from "react"

export const Card: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className }) => (
  <div className={`bg-white dark:bg-gray-800 rounded-lg shadow p-4 ${className}`}>{children}</div>
)

export const CardHeader: React.FC<{ children: React.ReactNode }> = ({ children }) => <div className="mb-4">{children}</div>
export const CardTitle: React.FC<{ children: React.ReactNode }> = ({ children }) => <h3 className="text-lg font-bold">{children}</h3>
export const CardDescription: React.FC<{ children: React.ReactNode }> = ({ children }) => <p className="text-gray-500">{children}</p>
export const CardContent: React.FC<{ children: React.ReactNode }> = ({ children }) => <div>{children}</div>
