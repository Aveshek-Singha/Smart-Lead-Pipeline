import 'dotenv/config';
import bcrypt from 'bcryptjs';
import { connectDb } from '../db.js';
import { Lead } from '../models/Lead.js';
import { User } from '../models/User.js';
import { calculateLeadScore } from '../utils/leadScoring.js';

const users = [
  { name: 'Admin Demo', email: 'admin@example.com', password: 'Password123!', role: 'admin' },
  { name: 'Sales Demo One', email: 'sales1@example.com', password: 'Password123!', role: 'sales' },
  { name: 'Sales Demo Two', email: 'sales2@example.com', password: 'Password123!', role: 'sales' }
];

const leadSeeds = [
  ['Nadia Rahman', 'nadia@example.com', 'Website', 1200, 'New'],
  ['Omar Hasan', 'omar@example.com', 'Facebook', 3200, 'Qualified'],
  ['Priya Das', 'priya@example.com', 'Phone', 7800, 'Proposal'],
  ['Tanvir Ahmed', 'tanvir@example.com', 'Other', 10000, 'Won'],
  ['Mita Chowdhury', 'mita@example.com', 'Website', 800, 'Lost']
];

async function seed() {
  await connectDb();
  await User.deleteMany({});
  await Lead.deleteMany({});

  const createdUsers = {};
  for (const user of users) {
    createdUsers[user.email] = await User.create({
      ...user,
      passwordHash: await bcrypt.hash(user.password, 10),
      password: undefined,
      emailConfirmed: true
    });
  }

  const assignedUsers = [createdUsers['sales1@example.com'], createdUsers['sales2@example.com']];
  await Lead.create(
    leadSeeds.map(([name, email, source, estimatedDealValue, stage], index) => ({
      name,
      email,
      phone: `+88017000000${index}`,
      source,
      estimatedDealValue,
      stage,
      leadScore: calculateLeadScore(stage, estimatedDealValue),
      assignedTo: assignedUsers[index % assignedUsers.length]._id
    }))
  );

  console.log('Seed complete.');
  console.log('Admin: admin@example.com / Password123!');
  console.log('Sales 1: sales1@example.com / Password123!');
  console.log('Sales 2: sales2@example.com / Password123!');
  process.exit(0);
}

seed().catch((error) => {
  console.error(error);
  process.exit(1);
});
