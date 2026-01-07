"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const platform_controller_1 = require("../controllers/platform.controller");
const router = (0, express_1.Router)();
router.get('/categories', platform_controller_1.listCategories);
router.get('/', platform_controller_1.listPlatforms);
exports.default = router;
