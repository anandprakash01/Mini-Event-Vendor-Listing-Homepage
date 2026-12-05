import express from "express";
import {getVendors, getVendorById, getFilterOptions} from "./vendor.controller.js";

const router = express.Router();

router.get("/filters", getFilterOptions);
router.get("/", getVendors);
router.get("/:id", getVendorById);

export default router;
