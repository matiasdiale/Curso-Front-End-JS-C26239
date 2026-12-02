function validarDatosCliente(nombre, email) {
  const nombreLimpio = nombre.trim();
  const emailLimpio = email.trim();
  const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailLimpio);

  if (nombreLimpio.length < 2) {
    return { ok: false, mensaje: "Ingresá un nombre válido (al menos 2 caracteres)." };
  }
  if (!emailValido) {
    return { ok: false, mensaje: "Ingresá un correo electrónico válido." };
  }
  return { ok: true, nombre: nombreLimpio, email: emailLimpio };
}