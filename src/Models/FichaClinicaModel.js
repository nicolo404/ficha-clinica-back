//generar un modelo de ficha clinica para mongodb usando mongoose
const mongoose = require("mongoose");

const FichaClinicaSchema = new mongoose.Schema({
  nombre: { type: String, required: true },
  rut: { type: String, required: true, unique: true },
  edad: { type: Number, required: true },
  sexo: { type: String, required: false },
  direccion: { type: String, required: true },
  telefono: { type: Number, required: true },
  motivo: { type: String, required: true },
  antecedentes: { type: String, required: true },
  alergias: { type: String, required: true },
  presionArterial: { type: Number, required: true },
  temperatura: { type: Number, required: true },
  frecuenciaCardiaca: { type: Number, required: true },
});

const FichaClinica = mongoose.model(
  "FichaClinica",
  FichaClinicaSchema,
  "ficha_clinica"
);

module.exports = FichaClinica;
