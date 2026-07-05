import React, { useState } from 'react';
import { FiEye, FiEyeOff } from 'react-icons/fi';

/**
 * Reusable input field component with validation messaging, prefix icons,
 * and built-in toggle controls for password visibility.
 *
 * @param {object} props
 * @param {string} props.label - Input field label.
 * @param {string} props.type - Input type (text, email, tel, password).
 * @param {string} props.name - Field name.
 * @param {string} props.value - Field value.
 * @param {function} props.onChange - Value change handler.
 * @param {string} props.error - Validation error message.
 * @param {string} props.placeholder - Input placeholder text.
 * @param {React.ComponentType} [props.icon] - Optional prefix icon component.
 * @param {boolean} [props.required=false] - If field is required.
 */
const InputField = ({
  label,
  type,
  name,
  value,
  onChange,
  error,
  placeholder,
  icon: Icon,
  required = false
}) => {
  const [showPassword, setShowPassword] = useState(false);

  // Toggle password visibility
  const isPasswordField = type === 'password';
  const inputType = isPasswordField ? (showPassword ? 'text' : 'password') : type;

  return (
    <div className="mb-3 text-start">
      {label && (
        <label htmlFor={name} className="form-label small fw-semibold text-secondary mb-1">
          {label} {required && <span className="text-danger">*</span>}
        </label>
      )}
      <div className="input-group has-validation">
        {/* Prefix Icon */}
        {Icon && (
          <span 
            className={`input-group-text bg-light text-muted border-end-0 border-gray-300 ${
              error ? 'border-danger' : ''
            }`}
            style={{ borderRadius: 'var(--velora-radius-md) 0 0 var(--velora-radius-md)' }}
          >
            <Icon size={18} />
          </span>
        )}

        {/* Input */}
        <input
          id={name}
          name={name}
          type={inputType}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
          className={`form-control form-control-velora ${
            Icon ? 'border-start-0' : ''
          } ${isPasswordField ? 'border-end-0' : ''} ${error ? 'is-invalid' : ''}`}
          style={{ 
            borderRadius: `0 ${isPasswordField ? '0' : 'var(--velora-radius-md)'} ${isPasswordField ? '0' : 'var(--velora-radius-md)'} 0`,
            borderLeft: Icon ? 'none' : '1px solid var(--velora-border)',
            borderRight: isPasswordField ? 'none' : '1px solid var(--velora-border)',
            paddingLeft: Icon ? '0.25rem' : '1rem'
          }}
        />

        {/* Password Visibility Toggle */}
        {isPasswordField && (
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className={`btn btn-outline-secondary bg-light border-start-0 text-muted d-flex align-items-center justify-content-center border-gray-300 px-3 ${
              error ? 'border-danger text-danger' : ''
            }`}
            style={{ 
              borderRadius: '0 var(--velora-radius-md) var(--velora-radius-md) 0',
              borderColor: error ? '#dc3545' : 'var(--velora-border)',
              zIndex: 5
            }}
            title={showPassword ? 'Hide Password' : 'Show Password'}
            aria-label={showPassword ? 'Hide Password' : 'Show Password'}
          >
            {showPassword ? <FiEyeOff size={18} /> : <FiEye size={18} />}
          </button>
        )}

        {/* Validation Feedback */}
        {error && <div className="invalid-feedback">{error}</div>}
      </div>
    </div>
  );
};

export default InputField;
