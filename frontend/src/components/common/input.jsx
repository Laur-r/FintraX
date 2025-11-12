import React from 'react';

const Input = ({ 
  type = 'text', 
  name, 
  placeholder, 
  value, 
  onChange, 
  error,
  className = '',
  ...props 
}) => {
  const handleChange = (e) => {
    if (onChange) {
      onChange(name, e.target.value);
    }
  };

  return (
    <div className="input-container">
      <input
        type={type}
        name={name}
        placeholder={placeholder}
        value={value}
        onChange={handleChange}
        className={`input-field ${error ? 'input-error' : ''} ${className}`}
        aria-invalid={error ? 'true' : 'false'}  // ← AGREGADO
        aria-describedby={error ? `error-${name}` : undefined}  // ← AGREGADO
        {...props}
      />
      {error && (
        <span 
          id={`error-${name}`}  // ← AGREGADO
          className="error-text"
          role="alert"  // ← AGREGADO
        >
          {error}
        </span>
      )}
    </div>
  );
};

export default Input;