"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
const app = (0, express_1.default)();
const PORT = process.env.PORT || 3001;
app.use((0, cors_1.default)());
app.use(express_1.default.json());
app.get('/', (req, res) => {
    res.json({ message: 'API is running' });
});
const auth_routes_1 = __importDefault(require("./routes/auth.routes"));
const platform_routes_1 = __importDefault(require("./routes/platform.routes"));
const account_routes_1 = __importDefault(require("./routes/account.routes"));
app.use('/api/auth', auth_routes_1.default);
app.use('/api/platforms', platform_routes_1.default);
app.use('/api/accounts', account_routes_1.default);
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
