//controlador para manejar las fichas clinicas
const FichaClinica = require("../Models/FichaClinicaModel");

const createFichaClinica = async (req, res) => {
  try {
    console.log("Req Body: ", req.body);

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

module.exports = {
  createFichaClinica,
  getFichaClinicaById,
};
