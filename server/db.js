import sqlite3 from 'sqlite3';
import { open } from 'sqlite';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const dbPath = path.resolve(__dirname, 'pets.sqlite');

export async function connectDB() {
  const db = await open({
    filename: dbPath,
    driver: sqlite3.Database
  });

  await db.exec(`
    CREATE TABLE IF NOT EXISTS pets (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      category TEXT NOT NULL,
      breed TEXT,
      age TEXT,
      gender TEXT,
      price TEXT,
      image TEXT,
      desc TEXT
    )
  `);

  // Seed data if table is empty
  const count = await db.get('SELECT COUNT(*) as count FROM pets');
  if (count.count === 0) {
    console.log('Seeding database with initial pets data...');
    const generateId = (name, breed) => {
      const str = `${name}-${breed}`.toLowerCase().replace(/[^a-z0-9]/g, '');
      let hash = 0;
      for (let i = 0; i < str.length; i++) {
        hash = Math.imul(31, hash) + str.charCodeAt(i) | 0;
      }
      return `pet_${Math.abs(hash).toString(16)}`;
    };

    const rawPets = [
      { name: 'Toby', category: 'dogs', breed: 'Golden Retriever', age: 'Puppy', gender: 'Male', price: '$150', image: '/toby.png', desc: 'Toby is a very energetic and friendly golden retriever. He loves to play fetch and go on long walks.' },
      { name: 'Fluffy', category: 'cats', breed: 'Tabby Cat', age: 'Adult', gender: 'Female', price: '$80', image: '/cat.png', desc: 'Fluffy is a very friendly and affectionate tabby cat looking for a warm home.' },
      { name: 'Bella', category: 'dogs', breed: 'Labrador', age: 'Adult', gender: 'Female', price: '$120', image: '/toby.png', desc: 'Bella is a gentle Labrador who is great with kids and loves swimming.' },
      { name: 'Luna', category: 'cats', breed: 'Persian', age: 'Puppy', gender: 'Female', price: '$90', image: '/cat.png', desc: 'Luna is a gorgeous Persian kitten who loves to nap in sunny windows.' },
      { name: 'Charlie', category: 'dogs', breed: 'Beagle', age: 'Senior', gender: 'Male', price: '$50', image: '/toby.png', desc: 'Charlie is a calm senior beagle who enjoys short walks and long naps.' },
      { name: 'Milo', category: 'cats', breed: 'Siamese', age: 'Adult', gender: 'Male', price: '$110', image: '/cat.png', desc: 'Milo is a vocal and highly intelligent Siamese cat who loves puzzles.' }
    ];

    const stmt = await db.prepare('INSERT INTO pets (id, name, category, breed, age, gender, price, image, desc) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)');
    for (const pet of rawPets) {
      const id = generateId(pet.name, pet.breed);
      await stmt.run([id, pet.name, pet.category, pet.breed, pet.age, pet.gender, pet.price, pet.image, pet.desc]);
    }
    await stmt.finalize();
    console.log('Database seeded successfully.');
  }

  return db;
}
