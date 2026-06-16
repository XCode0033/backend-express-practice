"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const body_parser_1 = __importDefault(require("body-parser"));
const routes_1 = __importDefault(require("../projects/1-finance-tracker/routes"));
const routes_2 = __importDefault(require("../projects/2-recipe-manager/routes"));
const routes_3 = __importDefault(require("../projects/3-book-library/routes"));
const routes_4 = __importDefault(require("../projects/4-contact-manager/routes"));
const routes_5 = __importDefault(require("../projects/5-workout-log/routes"));
const routes_6 = __importDefault(require("../projects/6-movie-tracker/routes"));
const app = (0, express_1.default)();
const PORT = 3011;
app.use(body_parser_1.default.json());
// TODO Week 1: Add global error handling middleware
app.use('/api/finance', routes_1.default);
app.use('/api/recipes', routes_2.default);
app.use('/api/books', routes_3.default);
app.use('/api/contacts', routes_4.default);
app.use('/api/workouts', routes_5.default);
app.use('/api/movies', routes_6.default);
app.listen(PORT, () => {
    console.log(`Practice server running on port ${PORT}`);
    console.log('');
    console.log('Projects available:');
    console.log(`  http://localhost:${PORT}/api/finance`);
    console.log(`  http://localhost:${PORT}/api/recipes`);
    console.log(`  http://localhost:${PORT}/api/books`);
    console.log(`  http://localhost:${PORT}/api/contacts`);
    console.log(`  http://localhost:${PORT}/api/workouts`);
    console.log(`  http://localhost:${PORT}/api/movies`);
});
