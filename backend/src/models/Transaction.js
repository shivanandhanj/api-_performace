import mongoose from 'mongoose';


const TransactionSchema = new mongoose.Schema(
{
accountId: { type: mongoose.Schema.Types.ObjectId, ref: 'Account', index: true },
amount: Number,
type: { type: String, enum: ['debit', 'credit'] },
category: String,
timestamp: { type: Date, index: true }
},
{ timestamps: true }
);


export default mongoose.model('Transaction', TransactionSchema);