import express from 'express';
import Loan from '../models/Loan.js';
import Transaction from '../models/Transaction.js';


const router = express.Router();


// GET /loans/:id/status (intentionally slow: recomputes every time)
router.get('/:id/status', async (req, res) => {
try {
const { id } = req.params;
const loan = await Loan.findById(id);
if (!loan) return res.status(404).json({ error: 'Loan not found' });


// Naive outstanding balance calculation: principal + simple interest - total credits
const transactions = await Transaction.find({ accountId: loan.accountId });
let paid = 0;
for (const txn of transactions) {
if (txn.type === 'credit') paid += txn.amount;
}
const outstanding = loan.principal + (loan.principal * loan.interestRate) / 100 - paid;


res.json({ loanId: loan._id, outstanding, recomputedFrom: transactions.length });
} catch (err) {
console.error(err);
res.status(500).json({ error: 'Server error' });
}
});


export default router;