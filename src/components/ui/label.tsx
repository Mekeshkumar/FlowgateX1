
import React from 'react';

interface LabelProps extends React.LabelHTMLAttributes<HTMLLabelElement> {
  children: React.ReactNode;
}

export const Label = ({ children, ...props }: LabelProps) => {
  return (
    <label className="mb-1 block font-medium text-gray-700 dark:text-gray-300" {...props}>
      {children}
    </label>
  );
};
