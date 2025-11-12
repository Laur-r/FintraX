import React, { useState } from 'react';
import Input from '../common/input';
import Button from '../common/button';
import { useNavigate } from 'react-router-dom'; // ✅ Agregado

const LoginForm = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const navigate = useNavigate(); // ✅ Declarado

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
    newErrors.email = 'El correo electrónico es obligatorio';  // ← CAMBIADO
  } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
    newErrors.email = 'Por favor, ingresa un correo electrónico válido (ejemplo: usuario@dominio.com)';  // ← CAMBIADO
  }
  
  if (!formData.password) {
    newErrors.password = 'La contraseña es obligatoria';  // ← CAMBIADO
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

      console.log('Respuesta completa del backend:', data);

      if (!response.ok) {
        throw new Error(data.error || data.mensaje || 'Error al iniciar sesión');
      }

      alert(`Bienvenido ${data.usuario.nombre}`);
      console.log('Token:', data.token);

      // ✅ Guardamos token y datos del usuario
      localStorage.setItem('token', data.token);
      localStorage.setItem('usuario', JSON.stringify(data.usuario));

      // ✅ Redirigimos correctamente sin recargar la app
      navigate('/menu');
    } catch (error) {
      console.error('Error en login:', error);
      setErrors({ general: error.message });
    } finally {
      setIsLoading(false);
    }
  };

  const handleCreateAccount = () => {
    navigate('/register');
  };

  const handleForgotPassword = () => {
    navigate('/forgot-password');
  };

  return (
    <form className="login-form" onSubmit={handleLogin}>
      {errors.general && (
        <div className="error-message general-error">
          {errors.general}
        </div>
      )}
      
      <div className="form-group">
        <Input
          type="email"
          name="email"
          placeholder="Correo"
          value={formData.email}
          onChange={handleInputChange}
          error={errors.email}
        />
      </div>

      <div className="form-group">
        <Input
          type="password"
          name="password"
          placeholder="Contraseña"
          value={formData.password}
          onChange={handleInputChange}
          error={errors.password}
        />
      </div>

      <div className="form-actions">
        <Button
          type="submit"
          variant="primary"
          loading={isLoading}
          fullWidth
        >
          Iniciar Sesión
        </Button>

        <Button
          type="button"
          variant="secondary"
          onClick={handleCreateAccount}
          fullWidth
        >
          Crear Cuenta
        </Button>
      </div>

      <div className="form-footer">
        <button 
          type="button"
          className="forgot-password-link"
          onClick={handleForgotPassword}
        >
          ¿Olvidaste tu Contraseña?
        </button>
      </div>
    </form>
  );
};

export default LoginForm;
