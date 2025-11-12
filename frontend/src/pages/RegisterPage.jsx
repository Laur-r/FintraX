import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import '../styles/Register.css';
import Navbar from '../components/Navbar.jsx';
import countries from "i18n-iso-countries";
import esCountries from "i18n-iso-countries/langs/es.json";

function RegisterPage() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    documento: '',
    email: '',
    password: '',
    confirmPassword: '',
    phone: '',
    pais: 'Colombia',
    acceptTerms: false
  });

  // Inicializar países
  countries.registerLocale(esCountries);

  // Obtener lista de países en español
  const countryList = Object.entries(countries.getNames("es")).map(([code, name]) => ({
    code,
    name
  }));

  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: type === 'checkbox' ? checked : value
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

    if (!formData.firstName.trim()) {
      newErrors.firstName = 'El nombre es obligatorio';
    } else if (formData.firstName.trim().length < 2) {
      newErrors.firstName = 'El nombre debe tener al menos 2 caracteres';
    }

    if (!formData.lastName.trim()) {
      newErrors.lastName = 'El apellido es obligatorio';
    } else if (formData.lastName.trim().length < 2) {
      newErrors.lastName = 'El apellido debe tener al menos 2 caracteres';
    }

    if (!formData.documento.trim()) {
      newErrors.documento = 'El documento es obligatorio';
    } else if (formData.documento.trim().length < 6) {
      newErrors.documento = 'El documento debe tener al menos 6 caracteres';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email) {
      newErrors.email = 'El correo electrónico es obligatorio';
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = 'Por favor, ingresa un correo electrónico válido (ejemplo: usuario@dominio.com)';
    }

    if (!formData.password) {
      newErrors.password = 'La contraseña es obligatoria';
    } else if (formData.password.length < 6) {
      newErrors.password = 'La contraseña debe tener al menos 6 caracteres';
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = 'Debes confirmar tu contraseña';
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Las contraseñas no coinciden. Por favor, verifica que sean iguales';
    }

    if (formData.phone && formData.phone.length < 10) {
      newErrors.phone = 'El teléfono debe tener al menos 10 dígitos (ejemplo: 3001234567)';
    }

    if (!formData.acceptTerms) {
      newErrors.acceptTerms = 'Debes aceptar los términos y condiciones para continuar';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsLoading(true);

    try {
      const response = await fetch('http://localhost:3000/api/usuarios/registro', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          documento: formData.documento,
          email: formData.email,
          password: formData.password,
          nombre: formData.firstName,
          apellido: formData.lastName,
          telefono: formData.phone,
          pais: formData.pais
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Error en el registro');
      }

      alert('¡Registro exitoso!');
      window.location.href = '/login';

    } catch (error) {
      console.error('Error:', error);
      alert(error.message || 'Error al registrarse');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="App"> 
      <Navbar />

      <div className="register-container">
        <div className="register-header">
          <h1 className="gradient-text">Crea tu cuenta</h1>
          <p>Comienza a llevar tus finanzas al siguiente nivel con Fintrax</p>
        </div>

        <form 
          className="register-form" 
          onSubmit={handleSubmit}
          noValidate
          aria-label="Formulario de registro de usuario"
        >
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="firstName">
                Nombre
                <span className="required-indicator" aria-label="campo obligatorio"> *</span>
              </label>
              <input
                type="text"
                id="firstName"
                name="firstName"
                value={formData.firstName}
                onChange={handleInputChange}
                className={errors.firstName ? 'error' : ''}
                placeholder="Tu nombre"
                aria-required="true"
                aria-invalid={errors.firstName ? 'true' : 'false'}
                aria-describedby={errors.firstName ? 'error-firstName' : undefined}
              />
              {errors.firstName && (
                <span 
                  id="error-firstName"
                  className="error-message"
                  role="alert"
                  aria-live="polite"
                >
                  <span className="error-icon" aria-hidden="true">⚠️</span>
                  {errors.firstName}
                </span>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="lastName">
                Apellido
                <span className="required-indicator" aria-label="campo obligatorio"> *</span>
              </label>
              <input
                type="text"
                id="lastName"
                name="lastName"
                value={formData.lastName}
                onChange={handleInputChange}
                className={errors.lastName ? 'error' : ''}
                placeholder="Tu apellido"
                aria-required="true"
                aria-invalid={errors.lastName ? 'true' : 'false'}
                aria-describedby={errors.lastName ? 'error-lastName' : undefined}
              />
              {errors.lastName && (
                <span 
                  id="error-lastName"
                  className="error-message"
                  role="alert"
                  aria-live="polite"
                >
                  <span className="error-icon" aria-hidden="true">⚠️</span>
                  {errors.lastName}
                </span>
              )}
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="documento">
              Documento
              <span className="required-indicator" aria-label="campo obligatorio"> *</span>
            </label>
            <input
              type="text"
              id="documento"
              name="documento"
              value={formData.documento}
              onChange={handleInputChange}
              className={errors.documento ? 'error' : ''}
              placeholder="Tu documento de identidad"
              aria-required="true"
              aria-invalid={errors.documento ? 'true' : 'false'}
              aria-describedby={errors.documento ? 'error-documento' : undefined}
            />
            {errors.documento && (
              <span 
                id="error-documento"
                className="error-message"
                role="alert"
                aria-live="polite"
              >
                <span className="error-icon" aria-hidden="true">⚠️</span>
                {errors.documento}
              </span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="email">
              Correo electrónico
              <span className="required-indicator" aria-label="campo obligatorio"> *</span>
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              className={errors.email ? 'error' : ''}
              placeholder="tu@email.com"
              aria-required="true"
              aria-invalid={errors.email ? 'true' : 'false'}
              aria-describedby={errors.email ? 'error-email' : undefined}
              autoComplete="email"
            />
            {errors.email && (
              <span 
                id="error-email"
                className="error-message"
                role="alert"
                aria-live="polite"
              >
                <span className="error-icon" aria-hidden="true">⚠️</span>
                {errors.email}
              </span>
            )}
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="phone">Teléfono (opcional)</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                className={errors.phone ? 'error' : ''}
                placeholder="+57 300 123 4567"
                aria-invalid={errors.phone ? 'true' : 'false'}
                aria-describedby={errors.phone ? 'error-phone' : undefined}
              />
              {errors.phone && (
                <span 
                  id="error-phone"
                  className="error-message"
                  role="alert"
                  aria-live="polite"
                >
                  <span className="error-icon" aria-hidden="true">⚠️</span>
                  {errors.phone}
                </span>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="pais">
                País
                <span className="required-indicator" aria-label="campo obligatorio"> *</span>
              </label>
              <select
                id="pais"
                name="pais"
                value={formData.pais}
                onChange={handleInputChange}
                className={`country-select ${errors.pais ? 'error' : ''}`}
                aria-required="true"
                aria-invalid={errors.pais ? 'true' : 'false'}
                aria-describedby={errors.pais ? 'error-pais' : undefined}
              >
                <option value="">Selecciona tu país</option>
                {countryList.map((country) => (
                  <option key={country.code} value={country.code}>
                    {country.name}
                  </option>
                ))}
              </select>
              {errors.pais && (
                <span 
                  id="error-pais"
                  className="error-message"
                  role="alert"
                  aria-live="polite"
                >
                  <span className="error-icon" aria-hidden="true">⚠️</span>
                  {errors.pais}
                </span>
              )}
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="password">
                Contraseña
                <span className="required-indicator" aria-label="campo obligatorio"> *</span>
              </label>
              <input
                type="password"
                id="password"
                name="password"
                value={formData.password}
                onChange={handleInputChange}
                className={errors.password ? 'error' : ''}
                placeholder="Mínimo 6 caracteres"
                aria-required="true"
                aria-invalid={errors.password ? 'true' : 'false'}
                aria-describedby={errors.password ? 'error-password' : undefined}
                autoComplete="new-password"
              />
              {errors.password && (
                <span 
                  id="error-password"
                  className="error-message"
                  role="alert"
                  aria-live="polite"
                >
                  <span className="error-icon" aria-hidden="true">⚠️</span>
                  {errors.password}
                </span>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="confirmPassword">
                Confirmar contraseña
                <span className="required-indicator" aria-label="campo obligatorio"> *</span>
              </label>
              <input
                type="password"
                id="confirmPassword"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleInputChange}
                className={errors.confirmPassword ? 'error' : ''}
                placeholder="Repite tu contraseña"
                aria-required="true"
                aria-invalid={errors.confirmPassword ? 'true' : 'false'}
                aria-describedby={errors.confirmPassword ? 'error-confirmPassword' : undefined}
                autoComplete="new-password"
              />
              {errors.confirmPassword && (
                <span 
                  id="error-confirmPassword"
                  className="error-message"
                  role="alert"
                  aria-live="polite"
                >
                  <span className="error-icon" aria-hidden="true">⚠️</span>
                  {errors.confirmPassword}
                </span>
              )}
            </div>
          </div>

          <div className="checkbox-group">
            <label className="checkbox-label">
              <input
                type="checkbox"
                name="acceptTerms"
                checked={formData.acceptTerms}
                onChange={handleInputChange}
                aria-required="true"
                aria-invalid={errors.acceptTerms ? 'true' : 'false'}
                aria-describedby={errors.acceptTerms ? 'error-acceptTerms' : undefined}
              />
              <span className="checkmark"></span>
              Acepto los <a href="/terms">términos y condiciones</a>
              <span className="required-indicator" aria-label="campo obligatorio"> *</span>
            </label>
            {errors.acceptTerms && (
              <span 
                id="error-acceptTerms"
                className="error-message"
                role="alert"
                aria-live="polite"
              >
                <span className="error-icon" aria-hidden="true">⚠️</span>
                {errors.acceptTerms}
              </span>
            )}
          </div>

          <button
            type="submit"
            className="register-button"
            disabled={isLoading}
            aria-label={isLoading ? 'Creando cuenta, por favor espera' : 'Crear cuenta'}
          >
            {isLoading ? (
              <>
                <span className="spinner" aria-hidden="true"></span>
                Creando cuenta...
              </>
            ) : (
              'Crear cuenta'
            )}
          </button>
        </form>

        <div className="register-footer">
          <p>¿Ya tienes cuenta? <Link to="/login">Inicia sesión aquí</Link></p>
        </div>
      </div>
    </div>
  );
}

export default RegisterPage;