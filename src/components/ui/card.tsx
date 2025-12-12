
import React from 'react';

interface CardProps {
  children: React.ReactNode;
}

export const Card = ({ children }: CardProps) => {
  return <div className="rounded-lg bg-white p-4 shadow-md dark:bg-gray-800">{children}</div>;
};
