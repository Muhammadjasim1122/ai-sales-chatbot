import mongoose from 'mongoose';

const UserSchema = new mongoose.Schema(
  {
   
    email: {
      type: String,
      trim: true,
      lowercase: true,
      sparse: true,
    },
    password: {
      type: String,
      // required: true,
      trim: true,
    },
    firstName: {
      type: String,
      trim: true,
    },
    usertype: {
      type: String,
      trim: true,
    },
    lastName: {
      type: String,
      trim: true,
    },
    whatsappNumber: { type: String },
    country: { type: String },
    city: { type: String },
    billingAddress: { type: String },
  },
  {
    timestamps: true,
  }
);

// ✅ Pre-save hook to generate a unique username if not provided
// UserSchema.pre('save', async function (next) {
//   if (!this.username) {
//     let baseUsername = this.email.split('@')[0]; 
//     let username = baseUsername;
//     let counter = 1;

//     while (await this.constructor.findOne({ username })) {
//       username = `${baseUsername}${counter}`;
//       counter++;
//     }

//     this.username = username;
//   }
//   next();
// });

const User = mongoose.model('User', UserSchema);
export default User;
