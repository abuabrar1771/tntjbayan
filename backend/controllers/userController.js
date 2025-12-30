import { User } from "../models/User.js";
import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken";
import sendMail from "../middleware/sendemail.js";

// NEW USER CREATION CODE
export const registerUser = async (req, res) => {
  try {
    const { uname, emailid, pass, mobileno } = req.body;
    let userdata = await User.findOne({ emailid });
    // checkk whether email already exists
    if (userdata) {
      res.status(400).json({
        message: "User Email Already Exists",
      });
    }
    //code to Raw password Hashed password

    const hashPassword = await bcrypt.hash(pass, 10);

    // generate otp confirmation via email
    const otp = Math.floor(Math.random() * 1000000);

    // Create new user data
    userdata = { uname, emailid, hashPassword, mobileno };

    // to send activation otp to email
    const userToken = jwt.sign(
      { userdata, otp },
      process.env.ACTIVATION_SECRET,
      {
        expiresIn: "15m",
      }
    );

    const msg = ` This is the otp code to confirm user Your mail is ${otp} `;

    // SEND OTP CODE TO USER EMAIL
    await sendMail(emailid, "OTP confirmation mail", msg);

    res.status(200).json({
      message: "OTP send to your mail",
      userToken,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// VERIFY OTP------------------------------------------

export const verifyUser = async (req, res) => {
  try {
    const { otp, userToken } = req.body;

    const verify = jwt.verify(userToken, process.env.ACTIVATION_SECRET);
    
    if (!verify) {
      return res.json({
        message: "OTP expired ",
      });
    }
    if (verify.otp !== otp) {
      return res.json({
        message: "Wrong OTP ",
      });
    }

    //const { uname, emailid, pass, mobileno } = req.body;
    await User.create({
      uname: verify.userdata.uname,
      emailid: verify.userdata.emailid,
      pass: verify.userdata.hashPassword,
      mobileno: verify.userdata.mobileno,
    });
    res.status(200).json({
      message: "User Registration Successfully done ",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// LOGIN CREDENTIAL
export const userLogin = async (req, res) => {
  try {
    const { emailid, pass } = req.body;

    const useremail = await User.findOne({ emailid });
    // checkk whether email already exists
    if (!useremail) {
      res.status(400).json({
        message: "Invalid Email ID",
      });
    }
    // CHECK PASSWORD
    const matchPassword = await bcrypt.compare(pass, useremail.pass);
    if (!matchPassword) {
      res.status(400).json({
        message: "Invalid Password",
      });
    }

    // create sign in token
    const token = jwt.sign({ _id: useremail.id }, process.env.JWT_SECRET, {
      expiresIn: "15d",
    });

    // Exclude user password from database to response only details

    const { pass: userPassword, ...userDetails } = useremail.toObject();
    return res.status(200).json({
      message: `Welcome to user ${useremail.uname}`,
      token,
      user: userDetails,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// PROFILE
export const myProfile = async (req, res) => {
  try {
    const userprofile = await User.findById(req.user._id).select("-pass");
    return res.status(200).json({
      userprofile,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};