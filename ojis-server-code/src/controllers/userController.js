import bcrypt from "bcryptjs";
import User from "../models/User.js";
import axios from "axios";
import mongoose from 'mongoose';


export const registerUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Check if user already exists
    let user = await User.findOne({ email });
    if (user) {
      return res.status(400).json({ message: 'User already exists' });
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Create new user
    user = new User({ email, password: hashedPassword });
    await user.save();

    res.status(201).json({
      message: 'User registered successfully',
      user: {
        id: user._id,
        email: user.email
      }
    });
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ message: 'Server error during registration' });
  }
};
export const loginUser = async (req, res) => {
  try {
    const { otp, phone } = req.body;

    const phoneWithoutZero = phone.replace(/^0+/, '');
    // const user = await User.findOne({ phone });
    const user = await User.findOne({ whatsappNumber: phoneWithoutZero });

    if (!user) {
      return res.status(404).json({ message: `User not found zxc ${phoneWithoutZero}` });
    }

    if (otp != user.password) {
      return res.status(400).json({ message: 'Invalid password' });
    }

    return res.status(200).json({
      success: true,
      message: 'Login successful',
      user: {
        id: user._id,
        email: user.email
      }
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ message: 'Server error during login' });
  }



};
export const loginAdmin = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Find user
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Compare hashed password
   // const isMatch = await bcrypt.compare(password, user.password);
   // if (!isMatch) {
    //  return res.status(400).json({ message: 'Invalid password' });
   // }


    console.log('Usertype:', user.usertype, 'Type:', typeof user.usertype);

    if (
      !user.usertype ||
      typeof user.usertype !== 'string' ||
      user.usertype.trim() !== 'admin'
    ) {
      return res.status(400).json({ message: 'Access denied: Admin type or user type is invalid' });
    }



    res.status(200).json({
      message: 'Login successful',
      user: {
        id: user._id,
        email: user.email
      }
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ message: 'Server error during login' });
  }
};
// export const saveuserdetails = async (req, res) => {
//     try {
//         const { userID, firstName, lastName, whatsAppNumber, country, city, billingAddress } = req.body;

//         if (!userID) {
//             return res.status(400).json({ message: "User ID is required" });
//         }

//         const updatedUser = await User.findByIdAndUpdate(
//             userID,
//             {
//                 firstName,
//                 lastName,
//                 whatsAppNumber,
//                 country,
//                 city,
//                 billingAddress
//             },
//             { new: true } 
//         );

//         if (!updatedUser) {
//             return res.status(404).json({ message: "User not found" });
//         }

//         return res.status(200).json({ message: "User updated successfully", user: updatedUser });

//     } catch (error) {
//         console.error(error);
//         return res.status(500).json({ message: "Server error", error });
//     }

// };


export const saveuserdetails = async (req, res) => {
  try {
    const { userID, firstName, lastName, whatsappNumber, country, city, billingAddress, email } = req.body;
        // const { userID, firstName, lastName, whatsappNumber, email } = req.body;


    const newwhatsappNumber = whatsappNumber.replace(/^[+0]+/, '');

    // if (!userID || userID === "N/A") {
    //   console.log("Email", email);
    //   const user = await User.findOne({ userID });
    //   if (user) {
    //     // ✅ Update existing user
    //     user.firstName = firstName;
    //     user.lastName = lastName;
    //     user.country = country;
    //     user.city = city;
    //     user.billingAddress = billingAddress;
    //     user.email = email;
    //     user.whatsappNumber = newwhatsappNumber;

    //     await user.save();
    //     return res.status(200).json({ message: "User updated successfully", user });
    //   }

    // }

    if (!userID || userID === "N/A") {

      // Create a new user if the userID is "N/A"
      const newUser = new User({
        firstName,
        lastName,
        whatsappNumber: newwhatsappNumber,
        country,
        city,
        billingAddress,
        email,
      });

      await newUser.save(); // Save the new user to the database
      return res.status(201).json({ message: "New user created successfully", user: newUser });
    }

    // If userID is provided and valid, attempt to find and update the existing user
    if (!mongoose.Types.ObjectId.isValid(userID)) {
      return res.status(400).json({ message: "Invalid user ID format" });
    }

    let user = await User.findById(userID);

    if (user) {
      // ✅ Update existing user
      user.firstName = firstName;
      user.lastName = lastName;
      user.whatsappNumber = newwhatsappNumber;
      user.country = country;
      user.city = city;
      user.billingAddress = billingAddress;
      user.email = email;

      await user.save();
      return res.status(200).json({ message: "User updated successfully", user });
    } else {
      // ❌ User not found, return an error
      return res.status(404).json({ message: "User not found" });
    }
  } catch (error) {
    console.error("Error saving user details:", error);
    return res.status(500).json({ message: "Server error", error });
  }
};





export const sendOtp = async (req, res) => {
  try {
    const { phone } = req.body;

    const phoneWithoutZero = phone.replace(/^0+/, '');
    // const user = await User.findOne({ phone });
    const user = await User.findOne({ whatsappNumber: phoneWithoutZero });
    if (user) {

      const phoneWithoutZero = phone.replace(/^0+/, '');


      const response = await axios.get(
        `https://www.appicfleet.com/fleet-management-pdf-cron/tcpdf/tcpdf/examples/gallabox_otp.php?number=${phoneWithoutZero}`
        // "https://www.appicfleet.com/fleet-management-pdf-cron/tcpdf/tcpdf/examples/gallabox_otp.php?number=923037447537"
      );

      if (response.data) {

        user.password = response.data.otp;
        await user.save();

        res.status(200).json({
          success: true,
          message: "OTP sent successfully!"
        });

      } else {
        res.status(500).json({
          success: false,
          message: "Failed to send OTP. Please try again."
        });
      }
    } else {
      //user doesnot exist.
      // console.log("User Does not exist");
      const phoneWithoutZero = phone.replace(/^0+/, '');


      const response = await axios.get(
        `https://www.appicfleet.com/fleet-management-pdf-cron/tcpdf/tcpdf/examples/gallabox_otp.php?number=${phoneWithoutZero}`
        // "https://www.appicfleet.com/fleet-management-pdf-cron/tcpdf/tcpdf/examples/gallabox_otp.php?number=923037447537"
      );
      // console.log("OTP response data:", response.data);


      if (response.data) {
        //number is valid

        const user = new User();
        user.whatsappNumber = phoneWithoutZero;
        user.password = response.data.otp;
        await user.save();

        res.status(200).json({
          success: true,
          message: "OTP sent successfully!"
        });

      } else {
        res.status(500).json({
          success: false,
          message: "Failed to send OTP. Please try again."
        });
      }


    }
  } catch (error) {
    console.error('Error sending OTP:', error);
    res.status(500).json({
      success: false,
      message: "Error sending OTP"
    });
  }
};


export const verifyotp = async (req, res) => {
  try {
    const { otp, phone } = req.body;

    const phoneWithoutZero = phone.replace(/^0+/, '');
    // const user = await User.findOne({ phone });
    const user = await User.findOne({ whatsappNumber: phoneWithoutZero });

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Compare hashed password
    const isMatch = await compare(otp, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid password' });
    }

    res.status(200).json({
      message: 'Login successful',
      user: {
        id: user._id,
        email: user.email
      }
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ message: 'Server error during login' });
  }
};


export const getUser = async (req, res) => {
  try {
    const { userId } = req.body;

    if (!userId) {
      return res.status(400).json({ success: false, message: "User ID is required" });
    }

    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    return res.status(200).json({
      success: true,
      message: "User data fetched successfully",
      user,
    });

  } catch (error) {
    console.error("Error fetching user:", error.message);
    return res.status(500).json({
      success: false,
      message: "An error occurred while fetching user data",
    });
  }
};



