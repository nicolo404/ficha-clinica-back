//controlador para manejar las fichas clinicas
const FichaClinica = require("../Models/FichaClinicaModel");

const createFichaClinica = async (req, res) => {
  try {
    //mapear los datos del req.body a un nuevo objeto FichaClinica
    const {
      nombre,
      rut,
      edad,
      sexo,
      direccion,
      telefono,
      motivo,
      antecedentes,
      alergias,
      presionArterial,
      temperatura,
      frecuenciaCardiaca,
    } = req.body;

    const fichaClinica = new FichaClinica({
      nombre,
      rut,
      edad,
      sexo,
      direccion,
      telefono,
      motivo,
      antecedentes,
      alergias,
      presionArterial,
      temperatura,
      frecuenciaCardiaca,
    });
    console.log("Ficha Clinica creada: ", fichaClinica);
    const result = await fichaClinica.save();
    console.log("Ficha Clinica guardada en DB", result);
    res
      .status(201)
      .json({ message: "Ficha Clinica created successfully", exito: true });
  } catch (error) {
    console.error("Error creating Ficha Clinica:", error);
    res.status(400).json({ message: error.message, exito: false });
  }
};

const getFichaClinicaById = async (req, res) => {
  try {
    const fichaClinica = await FichaClinica.findById(req.params.id);
    if (!fichaClinica) {
      return res.status(404).json({ message: "Ficha Clinica not found" });
    }
    res.status(200).json(fichaClinica);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const getFichasClinicas = async (req, res) => {
  try {
    const fichasClinicas = await FichaClinica.find();
    //mapear la respuesta para que el campo fecha_edicion cambiar nombre a fechaActualizacion
    const fichasClinicasMapped = fichasClinicas.map((ficha) => {
      const { fecha_edicion, ...rest } = ficha.toObject();
      return { ...rest, fechaActualizacion: fecha_edicion };
    });
    res.status(200).json(fichasClinicasMapped);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

module.exports = {
  createFichaClinica,
  getFichaClinicaById,
  getFichasClinicas,
};
