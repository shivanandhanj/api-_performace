import express from 'express';
import User from '../models/User.js';
import Account from '../models/Account.js';
import Transaction from '../models/Transaction.js';


const router = express.Router();


// GET /users/:id/transactions (intentionally slow: returns all)
router.get('/:id/transactions', async (req, res) => {
try {
const { id } = req.params;
const user = await User.findById(id);
if (!user) return res.status(404).json({ error: 'User not found' });


const accounts = await Account.find({ userId: id });
const accountIds = accounts.map((a) => a._id);


const transactions = await Transaction.find({ accountId: { $in: accountIds } })
.sort({ timestamp: -1 });


res.json(transactions);
} catch (err) {
console.error(err);
res.status(500).json({ error: 'Server error' });
}
});


export default router;