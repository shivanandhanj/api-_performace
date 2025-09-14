import dotenv from 'dotenv';
console.log('Clearing collections...');
await Promise.all([
User.deleteMany({}),
Account.deleteMany({}),
Transaction.deleteMany({}),
Loan.deleteMany({}),
]);


const userCount = 50; // increase if you want
const users = [];
for (let i = 0; i < userCount; i++) {
users.push({ name: faker.name.findName(), email: faker.internet.email() });
}
const createdUsers = await User.insertMany(users);


console.log('Creating accounts & loans...');
const accounts = [];
const loans = [];
for (const user of createdUsers) {
const numAccounts = faker.datatype.number({ min: 2, max: 4 });
for (let i = 0; i < numAccounts; i++) {
accounts.push({ userId: user._id, type: randType(), balance: faker.datatype.number({ min: 0, max: 100000 }) });
}


// ~50% users have a loan
if (Math.random() < 0.5) {
const principal = faker.datatype.number({ min: 50000, max: 1000000 });
const interestRate = faker.datatype.number({ min: 7, max: 18, precision: 0.01 });
const tenureMonths = faker.datatype.number({ min: 12, max: 84 });
const startDate = faker.date.past(3);
loans.push({ userId: user._id, accountId: null, principal, interestRate, tenureMonths, startDate });
}
}


const createdAccounts = await Account.insertMany(accounts);


// Attach each loan to a random account of that user
const createdLoans = [];
for (const loan of loans) {
const usersAccounts = createdAccounts.filter((a) => a.userId.toString() === loan.userId.toString());
const account = usersAccounts[Math.floor(Math.random() * usersAccounts.length)];
loan.accountId = account._id;
createdLoans.push(loan);
}
await Loan.insertMany(createdLoans);


console.log('Creating transactions (this can take a while)...');
const txBatch = [];
// target ~100k+ transactions overall
for (const account of createdAccounts) {
const txnCount = faker.datatype.number({ min: 800, max: 2500 });
for (let i = 0; i < txnCount; i++) {
txBatch.push({
accountId: account._id,
amount: faker.datatype.number({ min: 50, max: 10000, precision: 0.01 }),
type: Math.random() < 0.2 ? 'credit' : 'debit',
category: faker.helpers.randomize(['food', 'rent', 'travel', 'shopping', 'salary', 'emi', 'transfer']),
timestamp: faker.date.between(faker.date.past(2), new Date())
});


if (txBatch.length >= 5000) {
await Transaction.insertMany(txBatch);
txBatch.length = 0;
process.stdout.write('.');
}
}
}
if (txBatch.length) await Transaction.insertMany(txBatch);
console.log('\nSeeding complete.');


process.exit(0);
}


seed().catch((e) => {
console.error(e);
process.exit(1);
});