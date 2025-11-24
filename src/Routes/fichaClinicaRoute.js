const router = require("express").Router();
const fichaClinicaController = require("../Controllers/FichaClinicaController");

router.post(
  "/create-fichas-clinica",
  fichaClinicaController.createFichaClinica
);

router.get("/fichas-clinica", fichaClinicaController.getFichasClinicas);
// router.get("/fichas-clinica/:id", fichaClinicaController.getFichaClinicaById);
// router.put("/fichas-clinica/:id", fichaClinicaController.updateFichaClinica);
// router.delete("/fichas-clinica/:id", fichaClinicaController.deleteFichaClinica);

module.exports = router;
