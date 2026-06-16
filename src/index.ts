import express from 'express';
import bodyParser from 'body-parser';

import financeRoutes  from '../projects/1-finance-tracker/routes';
import recipeRoutes   from '../projects/2-recipe-manager/routes';
import bookRoutes     from '../projects/3-book-library/routes';
import contactRoutes  from '../projects/4-contact-manager/routes';
import workoutRoutes  from '../projects/5-workout-log/routes';
import movieRoutes    from '../projects/6-movie-tracker/routes';

const app = express();
const PORT = 3011;

app.use(bodyParser.json());

// TODO Week 1: Add global error handling middleware

app.use('/api/finance',  financeRoutes);
app.use('/api/recipes',  recipeRoutes);
app.use('/api/books',    bookRoutes);
app.use('/api/contacts', contactRoutes);
app.use('/api/workouts', workoutRoutes);
app.use('/api/movies',   movieRoutes);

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
