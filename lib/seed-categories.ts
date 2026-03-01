import { db } from '@/db';
import { categories } from '@/db/schema';

export const categoryNames = ['Front End', 'Back End', 'Full Stack', 'Certificate'];

async function main() {
  console.log('Seeding categories...');

  try {
    const values = categoryNames.map((name) => ({
      name,
      description: `project yang berhubungan dengan ${name.toLowerCase()}`,
    }));

    await db.insert(categories).values(values);

    console.log('Categories seeded successfully!');
  } catch (error) {
    console.error('Error seeding categories...', error);
    process.exit(1);
  }
}

main();
