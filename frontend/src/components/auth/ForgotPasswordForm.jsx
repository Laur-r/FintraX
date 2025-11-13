import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Input from '../common/input';
import Button from '../common/button';

const ForgotPasswordForm = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: '' });
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [mensaje, setMensaje] = useState('');

  const handleInputChange = (name, value) => {
    setFormData(prev => ({ ...prev, [name]: value }));

    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
    if (mensaje) setMensaje('');
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.email) {
      newErrors.email = 'El correo es requerido';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'El correo no es válido';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsLoading(true);
    setMensaje('');
    setErrors({});

    try {
      const response = await fetch('http://localhost:3000/api/usuarios/forgot-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: formData.email }),
      });

      const data = await response.json();

      if (response.ok) {
        setMensaje(data.mensaje);
        setFormData({ email: '' });
      } else {
        throw new Error(data.error || 'Error al procesar la solicitud');
      }
    } catch (error) {
      console.error('Error en recuperación:', error);
      setErrors({ general: error.message });
    } finally {
      setIsLoading(false);
    }
  };

  const handleBackToLogin = () => navigate('/login');

  return (
    <main 
      className="forgot-password-form" 
      role="form" 
      aria-labelledby="forgot-password-title"
    >
      <header className="forgot-password-header">
        <h1 id="forgot-password-title">Recuperar Contraseña</h1>
        <p>Te enviaremos instrucciones para restablecer tu contraseña</p>
      </header>

      {/* Mensajes accesibles */}
      {errors.general && (
        <div 
          className="error-message general-error" 
          aria-live="assertive"
        >
          {errors.general}
        </div>
      )}

      {mensaje && (
        <div 
          className="success-message"
          role="status" 
          aria-live="polite"
        >
          {mensaje}
        </div>
      )}

      <div className="form-group">
        <label htmlFor="email">Correo electrónico</label>
        <Input
          id="email"
          type="email"
          name="email"
          placeholder="Ingresa tu correo"
          value={formData.email}
          onChange={handleInputChange}
          error={errors.email}
          aria-describedby={errors.email ? 'email-error' : undefined}
          disabled={isLoading}
        />
        {errors.email && (
          <span id="email-error" className="error-text" aria-live="assertive">
            {errors.email}
          </span>
        )}
      </div>

      <div className="form-actions">
        <Button
          type="submit"
          variant="primary"
          loading={isLoading}
          fullWidth
        >
          Enviar Instrucciones
        </Button>

        <Button
          type="button"
          variant="secondary"
          onClick={handleBackToLogin}
          fullWidth
        >
          Volver al Inicio de Sesión
        </Button>
      </div>
    </main>
  );
};

export default ForgotPasswordForm;
