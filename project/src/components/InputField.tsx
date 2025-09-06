import React, { useState, useCallback } from 'react';

export interface InputFieldProps {
  label: string;
  type?: 'text' | 'email' | 'password' | 'number' | 'tel' | 'url';
  placeholder?: string;
  value: string;
  onChange: (value: string) => void;
  onBlur?: () => void;
  error?: string;
  required?: boolean;
  disabled?: boolean;
  maxLength?: number;
  pattern?: string;
  autoComplete?: string;
  className?: string;
}

const InputField: React.FC<InputFieldProps> = ({
  label,
  type = 'text',
  placeholder,
  value,
  onChange,
  onBlur,
  error,
  required = false,
  disabled = false,
  maxLength,
  pattern,
  autoComplete,
  className = '',
}) => {
  const [isFocused, setIsFocused] = useState(false);

  const handleFocus = useCallback(() => {
    setIsFocused(true);
  }, []);

  const handleBlur = useCallback(() => {
    setIsFocused(false);
    onBlur?.();
  }, [onBlur]);

  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    onChange(e.target.value);
  }, [onChange]);

  const inputId = `input-${label.toLowerCase().replace(/\s+/g, '-')}`;

  return (
    <div className={`flex flex-col space-y-2 ${className}`}>
      <label 
        htmlFor={inputId}
        className={`text-sm font-medium transition-colors duration-200 ${
          error ? 'text-red-600' : isFocused ? 'text-blue-600' : 'text-gray-700'
        }`}
      >
        {label}
        {required && <span className="text-red-500 ml-1">*</span>}
      </label>
      
      <div className="relative">
        <input
          id={inputId}
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={handleChange}
          onFocus={handleFocus}
          onBlur={handleBlur}
          disabled={disabled}
          required={required}
          maxLength={maxLength}
          pattern={pattern}
          autoComplete={autoComplete}
          className={`
            w-full px-4 py-3 rounded-lg border-2 transition-all duration-200
            focus:outline-none focus:ring-2 focus:ring-blue-500/20
            placeholder:text-gray-400
            ${disabled 
              ? 'bg-gray-50 border-gray-200 text-gray-500 cursor-not-allowed' 
              : error 
              ? 'border-red-300 focus:border-red-500 bg-red-50' 
              : isFocused
              ? 'border-blue-500 bg-white shadow-lg'
              : 'border-gray-300 bg-white hover:border-gray-400'
            }
          `}
        />
        
        {/* Character counter for maxLength */}
        {maxLength && (
          <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
            <span className={`text-xs ${
              value.length > maxLength * 0.8 ? 'text-orange-500' : 'text-gray-400'
            }`}>
              {value.length}/{maxLength}
            </span>
          </div>
        )}
      </div>
      
      {/* Error message */}
      {error && (
        <div className="flex items-center space-x-2 text-red-600 text-sm">
          <svg className="w-4 h-4 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
          </svg>
          <span>{error}</span>
        </div>
      )}
    </div>
  );
};

export default InputField;