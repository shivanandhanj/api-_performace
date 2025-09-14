import mongoose from 'mongoose';


const AccountSchema = new mongoose.Schema(
{
userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', index: true },
type: { type: String, enum: ['savings', 'checking', 'credit'], default: 'savings' },
balance: { type: Number, default: 0 },
},
{ timestamps: true }
);


export default mongoose.model('Account', AccountSchema);