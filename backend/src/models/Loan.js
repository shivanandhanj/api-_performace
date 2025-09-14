

import mongoose from 'mongoose';


const LoanSchema = new mongoose.Schema(
{
userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', index: true },
accountId: { type: mongoose.Schema.Types.ObjectId, ref: 'Account', index: true },
principal: Number,
interestRate: Number, // annual %
tenureMonths: Number,
startDate: Date,
},
{ timestamps: true }
);


export default mongoose.model('Loan', LoanSchema);