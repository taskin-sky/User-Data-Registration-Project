import JWTConfig from '../configs/jwt.config.js';
import User from '../models/user.model.js';
import bcrypt from 'bcryptjs';

// 1)  REGISTER CONTROLLER
const registerUser = async (req, res) => {
  try {
    const {
      firstName,
      middleName,
      lastName,
      NIDNumber,
      phoneNumber,
      password,
      bloodGroup,
    } = req.body;

    if (
      !firstName ||
      !lastName ||
      !NIDNumber ||
      !phoneNumber ||
      !password ||
      !bloodGroup
    ) {
      return res.status(400).json({
        success: false,
        message: 'All fields are required',
      });
    }

    const existingUser = await User.findOne({
      $or: [{ NIDNumber }, { phoneNumber }],
    });

    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: 'User already exists with this NID or phone number',
      });
    }

    const user = await User.create({
      firstName,
      middleName,
      lastName,
      NIDNumber,
      phoneNumber,
      password,
      bloodGroup,
    });

    res.status(201).json({
      success: true,
      message: 'User registered successfully',
      data: {
        id: user._id,
        firstName: user.firstName,
        middleName: user.middleName,
        lastName: user.lastName,
        phoneNumber: user.phoneNumber,
        bloodGroup: user.bloodGroup,
        NIDNumber: user.NIDNumber,
        password: user.password,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message,
    });
  }
};

// 2) LOGIN CONTROLLER
const loginUser = async (req, res) => {
  try {
    const existingToken = req.cookies['Authentic-user-token'];
    if (existingToken) {
      const decoded = JWTConfig.decodeToken(existingToken);
      if (decoded) {
        return res.status(200).json({
          success: true,
          message: 'You are already logged in',
          user: {
            id: decoded.id,
            phoneNumber: req.body.phoneNumber,
          },
        });
      }
    }

    const { phoneNumber, password } = req.body;

    const user = await User.findOne({ phoneNumber });

    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'FAILED TO LOGIN: INVALID CREDENTIALS',
      });
    }

    const isMatch = await bcrypt.compare(password, user?.password);

    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: 'FAILED TO LOGIN: PASSWORD INVALID ',
      });
    } else {
      const token = JWTConfig.encodeToken(
        user?.phoneNumber,
        user?._id.toString()
      );

      res.cookie('Authentic-user-token', token);

      res.status(200).json({
        success: true,
        message: 'USER LOGIN SUCCESSFUL',
        user: {
          id: user?._id,
          phoneNumber: user?.phoneNumber,
          firstName: user?.firstName,
        },
        token: token,
      });
    }
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'USER LOGIN FAILED',
      error: error.message,
    });
  }
};

// 3) LOGOUT CONTROLLER
const logoutUser = async (req, res) => {
  try {
    const token = req.cookies['Authentic-user-token'];

    if (!token) {
      return res.status(401).json({
        success: false,
        message: 'USER IS NOT LOGGED IN',
      });
    }

    res.clearCookie('Authentic-user-token', {
      httpOnly: true,
      secure: process.env.NODE_ENVIRONMENT === 'production',
      sameSite: 'strict',
    });

    return res.status(200).json({
      success: true,
      message: 'USER LOGOUT SUCCESSFUL',
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'USER LOGOUT FAILED',
      error: error.message,
    });
  }
};

// 4) READ SINGLE PROFILE
const getSingleUser = async (req, res) => {
  try {
    const userId = req.user.id;
    const user = await User.findById(userId).select('-password');

    if (!user) {
      return res
        .status(404)
        .json({ success: false, message: 'User not found' });
    }

    res.status(200).json({ success: true, data: user });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// 5) READ ALL PROFILES
const getAllUsers = async (req, res) => {
  try {
    const users = await User.find()
      .select('firstName middleName lastName bloodGroup phoneNumber -_id')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      totalUser: users.length,
      data: users,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// 6) UPDATE SINGLE USER
const updateUser = async (req, res) => {
  try {
    const userId = req.user.id;
    const updates = req.body;

    delete updates.password;

    const updatedUser = await User.findByIdAndUpdate(userId, updates, {
      new: true,
      runValidators: true,
    }).select('-password');

    res.status(200).json({
      success: true,
      message: 'Profile updated successfully',
      data: updatedUser,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// 7) DELETE SINGLE USER (Deletes own account)
const deleteUser = async (req, res) => {
  try {
    const userId = req.user.id;

    await User.findByIdAndDelete(userId);

    res.clearCookie('Authentic-user-token');

    res.status(200).json({
      success: true,
      message: 'User account deleted successfully',
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const UserController = {
  registerUser,
  loginUser,
  logoutUser,
  getSingleUser,
  getAllUsers,
  updateUser,
  deleteUser,
};

export default UserController;
