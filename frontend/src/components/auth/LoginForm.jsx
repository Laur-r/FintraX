import React, { useState } from 'react';
import Input from '../common/input';
import Button from '../common/button';
import { useNavigate } from 'react-router-dom';

const LoginForm = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  const handleInputChange = (name, value) => {
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.email) {
      newErrors.email = 'El correo electrónico es obligatorio';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Por favor, ingresa un correo electrónico válido (ejemplo: usuario@dominio.com)';
    }

    if (!formData.password) {
      newErrors.password = 'La contraseña es obligatoria';
    } else if (formData.password.length < 6) {
      newErrors.password = 'La contraseña debe tener al menos 6 caracteres';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;
    setIsLoading(true);

    try {
      const response = await fetch('http://localhost:3000/api/usuarios/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || data.mensaje || 'Error al iniciar sesión');
      }

      alert(`Bienvenido ${data.usuario.nombre}`);
      localStorage.setItem('token', data.token);
      localStorage.setItem('usuario', JSON.stringify(data.usuario));
      navigate('/menu');
    } catch (error) {
      setErrors({ general: error.message });
    } finally {
      setIsLoading(false);
    }
  };

  const handleCreateAccount = () => navigate('/register');
  const handleForgotPassword = () => navigate('/forgot-password');

  return (
    <form className="login-form" onSubmit={handleLogin} aria-labelledby="login-title">
      <h2 id="login-title" className="sr-only">Formulario de inicio de sesión</h2>

      {errors.general && (
        <div className="error-message general-error" role="alert">
          {errors.general}
        </div>
      )}

      <fieldset>
        <legend className="sr-only">Datos de inicio de sesión</legend>

        <div className="form-group">
          <label htmlFor="email">Correo electrónico</label>
          <Input
            id="email"
            type="email"
            name="email"
            placeholder="Ejemplo: usuario@dominio.com"
            value={formData.email}
            onChange={handleInputChange}
            error={errors.email}
            required
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "email-error" : undefined}
          />
          {errors.email && (
            <span id="email-error" role="alert" className="error-text">{errors.email}</span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="password">Contraseña</label>
          <Input
            id="password"
            type="password"
            name="password"
            placeholder="Tu contraseña"
            value={formData.password}
            onChange={handleInputChange}
            error={errors.password}
            required
            aria-invalid={!!errors.password}
            aria-describedby={errors.password ? "password-error" : undefined}
          />
          {errors.password && (
            <span id="password-error" role="alert" className="error-text">{errors.password}</span>
          )}
        </div>
      </fieldset>

      <div className="form-actions">
        <Button
          type="submit"
          variant="primary"
          loading={isLoading}
          fullWidth
          aria-label="Iniciar sesión en FintraX"
        >
          Iniciar Sesión
        </Button>

        <Button
          type="button"
          variant="secondary"
          onClick={handleCreateAccount}
          fullWidth
          aria-label="Crear nueva cuenta en FintraX"
        >
          Crear Cuenta
        </Button>
      </div>

      <div className="form-footer">
        <button
          type="button"
          className="forgot-password-link"
          onClick={handleForgotPassword}
          aria-label="Recuperar tu contraseña si la olvidaste"
        >
          ¿Olvidaste tu Contraseña?
        </button>
      </div>
    </form>
  );
};

export default LoginForm;
