import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import Input from '../common/input';
import Button from '../common/button';

const ResetPasswordForm = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const token = searchParams.get('token');

  const [formData, setFormData] = useState({
    nuevaPassword: '',
    confirmarPassword: ''
  });
  const [isLoading, setIsLoading] = useState(false);
  const [validatingToken, setValidatingToken] = useState(true);
  const [errors, setErrors] = useState({});
  const [mensaje, setMensaje] = useState('');
  const [tokenValido, setTokenValido] = useState(false);

  useEffect(() => {
    const validarToken = async () => {
      if (!token) {
        setErrors({ general: 'Token no encontrado en la URL' });
        setTokenValido(false);
        setValidatingToken(false);
        return;
      }

      try {
        const response = await fetch(
          `http://localhost:3000/api/usuarios/validate-token/${token}`
        );
        const data = await response.json();

        if (response.ok && data.valid) {
          setTokenValido(true);
        } else {
          setErrors({ general: data.error || 'El enlace es inválido o ha expirado' });
          setTokenValido(false);
        }
      } catch (err) {
        setErrors({ general: 'Error al validar el enlace' });
        setTokenValido(false);
        console.error(err);
      } finally {
        setValidatingToken(false);
      }
    };

    validarToken();
  }, [token]);

  const handleInputChange = (name, value) => {
    setFormData(prev => ({ ...prev, [name]: value }));

    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
    if (mensaje) setMensaje('');
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.nuevaPassword) {
      newErrors.nuevaPassword = 'La nueva contraseña es requerida';
    } else if (formData.nuevaPassword.length < 6) {
      newErrors.nuevaPassword = 'La contraseña debe tener al menos 6 caracteres';
    }

    if (!formData.confirmarPassword) {
      newErrors.confirmarPassword = 'Debes confirmar la contraseña';
    } else if (formData.nuevaPassword !== formData.confirmarPassword) {
      newErrors.confirmarPassword = 'Las contraseñas no coinciden';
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
      const response = await fetch('http://localhost:3000/api/usuarios/reset-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          token,
          nuevaPassword: formData.nuevaPassword
        }),
      });

      const data = await response.json();

      if (response.ok) {
        setMensaje(data.mensaje);
        setTimeout(() => navigate('/login'), 2000);
      } else {
        throw new Error(data.error || 'Error al restablecer la contraseña');
      }
    } catch (error) {
      console.error('Error en restablecimiento:', error);
      setErrors({ general: error.message });
    } finally {
      setIsLoading(false);
    }
  };

  const handleRequestNewLink = () => navigate('/forgot-password');

  if (validatingToken) {
    return (
      <div className="loading-container" role="status" aria-live="polite">
        <div className="spinner" aria-hidden="true"></div>
        <p>Validando enlace...</p>
      </div>
    );
  }

  if (!tokenValido) {
    return (
      <section className="error-container" role="alert">
        <div className="error-icon" aria-hidden="true">
          <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
        </div>
        <h2>Enlace inválido</h2>
        <p>{errors.general}</p>
        <Button
          type="button"
          variant="primary"
          onClick={handleRequestNewLink}
          fullWidth
        >
          Solicitar nuevo enlace
        </Button>
      </section>
    );
  }

  return (
    <main
      className="reset-password-form"
      role="form"
      aria-labelledby="reset-password-title"
    >
      <header className="reset-password-header">
        <h1 id="reset-password-title">Crear Nueva Contraseña</h1>
        <p>Ingresa tu nueva contraseña para tu cuenta</p>
      </header>

      {errors.general && (
        <div className="error-message general-error" aria-live="assertive">
          {errors.general}
        </div>
      )}

      {mensaje && (
        <div className="success-message" role="status" aria-live="polite">
          {mensaje} Redirigiendo...
        </div>
      )}

      <div className="form-group">
        <label htmlFor="nuevaPassword">Nueva contraseña</label>
        <Input
          id="nuevaPassword"
          type="password"
          name="nuevaPassword"
          placeholder="Mínimo 6 caracteres"
          value={formData.nuevaPassword}
          onChange={handleInputChange}
          error={errors.nuevaPassword}
          aria-describedby={errors.nuevaPassword ? 'nuevaPassword-error' : undefined}
          disabled={isLoading}
        />
        {errors.nuevaPassword && (
          <span id="nuevaPassword-error" className="error-text" aria-live="assertive">
            {errors.nuevaPassword}
          </span>
        )}
      </div>

      <div className="form-group">
        <label htmlFor="confirmarPassword">Confirmar contraseña</label>
        <Input
          id="confirmarPassword"
          type="password"
          name="confirmarPassword"
          placeholder="Confirma tu nueva contraseña"
          value={formData.confirmarPassword}
          onChange={handleInputChange}
          error={errors.confirmarPassword}
          aria-describedby={errors.confirmarPassword ? 'confirmarPassword-error' : undefined}
          disabled={isLoading}
        />
        {errors.confirmarPassword && (
          <span id="confirmarPassword-error" className="error-text" aria-live="assertive">
            {errors.confirmarPassword}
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
          Restablecer Contraseña
        </Button>

        <Button
          type="button"
          variant="secondary"
          onClick={handleRequestNewLink}
          fullWidth
        >
          Solicitar nuevo enlace
        </Button>
      </div>
    </main>
  );
};

export default ResetPasswordForm;
