// Helper to generate a deterministic ID based on pet details so links don't break on reload
const generateId = (name, breed) => {
  const str = `${name}-${breed}`.toLowerCase().replace(/[^a-z0-9]/g, '')
  let hash = 0
  for (let i = 0; i < str.length; i++) {
    hash = Math.imul(31, hash) + str.charCodeAt(i) | 0
  }
  return `pet_${Math.abs(hash).toString(16)}`
}

const rawPets = [
  { name: 'Toby', category: 'dogs', breed: 'Golden Retriever', age: 'Puppy', gender: 'Male', price: '$150', image: '/toby.png', desc: 'Toby is a very energetic and friendly golden retriever. He loves to play fetch and go on long walks.' },
  { name: 'Fluffy', category: 'cats', breed: 'Tabby Cat', age: 'Adult', gender: 'Female', price: '$80', image: '/cat.png', desc: 'Fluffy is a very friendly and affectionate tabby cat looking for a warm home.' },
  { name: 'Bella', category: 'dogs', breed: 'Labrador', age: 'Adult', gender: 'Female', price: '$120', image: '/toby.png', desc: 'Bella is a gentle Labrador who is great with kids and loves swimming.' },
  { name: 'Luna', category: 'cats', breed: 'Persian', age: 'Puppy', gender: 'Female', price: '$90', image: '/cat.png', desc: 'Luna is a gorgeous Persian kitten who loves to nap in sunny windows.' },
  { name: 'Charlie', category: 'dogs', breed: 'Beagle', age: 'Senior', gender: 'Male', price: '$50', image: '/toby.png', desc: 'Charlie is a calm senior beagle who enjoys short walks and long naps.' },
  { name: 'Milo', category: 'cats', breed: 'Siamese', age: 'Adult', gender: 'Male', price: '$110', image: '/cat.png', desc: 'Milo is a vocal and highly intelligent Siamese cat who loves puzzles.' }
]

export const petsData = rawPets.map(pet => ({
  ...pet,
  id: generateId(pet.name, pet.breed)
}))

export const categoriesData = [
  { id: 'dogs', name: 'Dogs', icon: 'Dog', color: 'bg-teal-100', text: 'text-teal-700' },
  { id: 'cats', name: 'Cats', icon: 'Cat', color: 'bg-yellow-100', text: 'text-yellow-700' },
  { id: 'birds', name: 'Birds', icon: 'Bird', color: 'bg-blue-100', text: 'text-blue-700' },
  { id: 'fishes', name: 'Fishes', icon: 'Fish', color: 'bg-purple-100', text: 'text-purple-700' },
]
