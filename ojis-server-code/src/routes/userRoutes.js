// routes/userRoutes.js
import express from 'express';
import { registerUser, loginUser ,saveuserdetails ,loginAdmin ,sendOtp ,verifyotp ,getUser} from '../controllers/userController.js';

const router = express.Router();

// Registration Route
router.post('/register', registerUser);

// Login Route
router.post('/login', loginUser);
router.post('/adminlogin', loginAdmin);
router.post('/saveuserdetails', saveuserdetails);
router.post('/send-otp', sendOtp);
router.post('/verify-otp', verifyotp);
router.post('/getuser', getUser );

export default router;
