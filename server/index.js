import express from 'express';
import cors from 'cors';
import { connectDB } from './db.js';
import { body, validationResult } from 'express-validator';

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

let db;
connectDB().then(database => {
  db = database;
  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
}).catch(err => {
  console.error('Failed to connect to database', err);
});

// Helper for generating deterministic or random ID if needed
const generateId = () => `pet_${Math.random().toString(36).substr(2, 9)}`;

// Validation middleware for creating and updating pets
const petValidationRules = [
  body('name').notEmpty().withMessage('Name is required'),
  body('category').notEmpty().withMessage('Category is required'),
  body('breed').notEmpty().withMessage('Breed is required'),
  body('age').notEmpty().withMessage('Age is required'),
  body('gender').notEmpty().withMessage('Gender is required'),
  body('price').notEmpty().withMessage('Price is required'),
  body('desc').notEmpty().withMessage('Description is required')
];

const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (errors.isEmpty()) return next();
  return res.status(400).json({ errors: errors.array() });
};

// READ - Get all pets
app.get('/api/pets', async (req, res) => {
  try {
    const pets = await db.all('SELECT * FROM pets');
    res.json(pets);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch pets' });
  }
});

// READ - Get a single pet by ID
app.get('/api/pets/:id', async (req, res) => {
  try {
    const pet = await db.get('SELECT * FROM pets WHERE id = ?', [req.params.id]);
    if (!pet) {
      return res.status(404).json({ error: 'Pet not found' });
    }
    res.json(pet);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch pet' });
  }
});

// CREATE - Add a new pet
app.post('/api/pets', petValidationRules, validate, async (req, res) => {
  try {
    const { name, category, breed, age, gender, price, image, desc } = req.body;
    const id = generateId();
    
    await db.run(
      'INSERT INTO pets (id, name, category, breed, age, gender, price, image, desc) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
      [id, name, category, breed, age, gender, price, image || '/toby.png', desc]
    );
    
    res.status(201).json({ message: 'Pet added successfully', id });
  } catch (error) {
    res.status(500).json({ error: 'Failed to add pet' });
  }
});

// UPDATE - Edit pet details
app.put('/api/pets/:id', petValidationRules, validate, async (req, res) => {
  try {
    const { name, category, breed, age, gender, price, image, desc } = req.body;
    const { id } = req.params;
    
    const pet = await db.get('SELECT * FROM pets WHERE id = ?', [id]);
    if (!pet) return res.status(404).json({ error: 'Pet not found' });

    await db.run(
      'UPDATE pets SET name = ?, category = ?, breed = ?, age = ?, gender = ?, price = ?, image = ?, desc = ? WHERE id = ?',
      [name, category, breed, age, gender, price, image || pet.image, desc, id]
    );
    
    res.json({ message: 'Pet updated successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to update pet' });
  }
});

// DELETE - Remove a pet
app.delete('/api/pets/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const pet = await db.get('SELECT * FROM pets WHERE id = ?', [id]);
    if (!pet) return res.status(404).json({ error: 'Pet not found' });

    await db.run('DELETE FROM pets WHERE id = ?', [id]);
    res.json({ message: 'Pet removed successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete pet' });
  }
});
