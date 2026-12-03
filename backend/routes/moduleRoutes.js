const express = require("express");
const router = express.Router();
const {
  getModules,
  getModuleById,
  createModule,
  updateModule,
  deleteModule,
} = require("../controllers/moduleController");
const { getLevelsByModule } = require("../controllers/levelController");
const { protect } = require("../middleware/authMiddleware");
const { requireRole } = require("../middleware/roleMiddleware");
const { validate } = require("../middleware/validateMiddleware");
const { validateModule } = require("../validators/moduleValidator");

router.get("/", getModules);
router.get("/:moduleId", getModuleById);
router.get("/:moduleId/levels", getLevelsByModule);
router.post("/", protect, requireRole("admin"), validate(validateModule), createModule);
router.put("/:moduleId", protect, requireRole("admin"), updateModule);
router.delete("/:moduleId", protect, requireRole("admin"), deleteModule);

module.exports = router;
