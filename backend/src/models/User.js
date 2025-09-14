import mongoose from 'mongoose';


const UserSchema = new mongoose.Schema(
{
name: String,
email: { type: String, unique: true },
},
{ timestamps: { createdAt: 'createdAt', updatedAt: 'updatedAt' } }
);


export default mongoose.model('User', UserSchema);