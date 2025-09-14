import express from 'express';
import Account from '../models/Account.js';
import Transaction from '../models/Transaction.js';
import Loan from '../models/Loan.js';


const router = express.Router();


// GET /accounts/:id/details (intentionally slow: no pagination, multiple collection reads)
router.get('/:id/details', async (req, res) => {
try {
const { id } = req.params;
const account = await Account.findById(id);
if (!account) return res.status(404).json({ error: 'Account not found' });


// Fetch everything for this account (no pagination)
const transactions = await Transaction.find({ accountId: id }).sort({ timestamp: -1 });
const loan = await Loan.findOne({ accountId: id });


res.json({ account, transactions, loan });
} catch (err) {
console.error(err);
res.status(500).json({ error: 'Server error' });
}
});


export default router;