const bcrypt = require("bcrypt");
const User = require("../models/User");
const jwt = require("jsonwebtoken");
// const transporter = '';

async function signUp(req, res) {
  try {
    const { username, password, email, role, phoneNumber } = req.body;

    // Validation
    if (!username || !password) return res.status(400).json({ message: "Username and password are required.", });

    //this statement uses regex to validate the password which should have alphabetic letter, number and symbol;
    if (password.length < 8 ||
      !/[a-zA-Z]/.test(password) ||
      !/[0-9]/.test(password) ||
      !/[!@#$%^&*(),.?":{}|<>]/.test(password))
      return res.status(400).json({ message: "The password should follows the following rules: \n - Password must be more than or equal 8 characters \n - Password must have letter(a-Z) \n - Password must have symbols (@#$%^&*(),.?:)", });


    // this is regex to validate the entered email
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return res.status(400).json({ message: 'Please provide a valid email address.', })

    const user = await User.create({
      username,
      hashedPassword: await bcrypt.hash(password, 12),
      email,
      role,
      phoneNumber,
      //resetPasswordExpires,
      //resetPasswordExpires,
    });

    const { _id, createdAt, updatedAt } = user;

    res
      .status(201)
      .json({ username: user.username, _id, createdAt, updatedAt });
  } catch (err) {
    console.log(err);
    if (err.name === "ValidationError") {
      return res.status(400).json({
        message: err.message,
      });
    }
    if (err.code === 11000) {
      if (err.keyValue.username) {
        return res.status(409).json({
          message: "Username already exists",
        });
      }

      if (err.keyValue.email) {
        return res.status(409).json({
          message: "Email already exists",
        });
      }
    }

    return res.status(500).json({
      message: "Internal Server Error",
    });
  }
}

async function signIn(req, res) {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({
        message: "Username and password are required.",
      });
    }
    const user = await User.findOne({ username: username.toLowerCase().trim() });
    if (!user) {
      return res.status(401).json({ message: "Invalid credentials." });
    }

    const isPasswordCorrect = await bcrypt.compare(
      password,
      user.hashedPassword,
    );
    if (!isPasswordCorrect) {
      return res.status(401).json({ message: "Invalid credentials." });
    }

    // Construct the payload
    const payload = { username: user.username, _id: user._id, role: user.role };


    const accessToken = jwt.sign(payload, process.env.JWT_SECRET, {
      expiresIn: "8h",
    });
    return res.status(200).json({
      accessToken,
      user: {
        _id: user._id,
        username: user.username,
        role: user.role
      },
    });
  } catch (err) {
    console.error(err);

    return res.status(500).json({
      message: "Internal Server Error",
    });
  }
}

async function verifyUser(req, res) {
  try {
    const user = await User.findById(req.user._id);

    if (!user) {
      return res.status(404).json({
        message: "User not found.",
      });
    }

    return res.status(200).json({
      _id: user._id,
      username: user.username,
      // email: user.email,
      // isVerified: user.isVerified,
      // role: user.role,
    });
  } catch (err) {
    console.error(err);

    return res.status(500).json({
      message: "Internal Server Error",
    });
  }
}

async function sendVerificationEmail(req, res) {
  try {
    //check that the user exist in db
    const user = await verifyUser(req, res);

    if (user.isVerified) {
      return res.status(400).json({ message: "Email is already verified" });
    }

    //generate the email verification token 
    const payload = { email: user.email, _id: user._id };
    const resetPasswordToken = jwt.sign(payload, process.env.JWT_SECRET, {
      expiresIn: "1h",
    });
    const resetPasswordExpires = Date.now() + (60 * 60 * 1000);

    const updatedUser = await User.findByIdAndUpdate(user._id, {
      username: user.username,
      hashedPassword: user.hashedPassword,
      email: user.email,
      phoneNumber: user.phoneNumber,
      isVerified: user.isVerified,
      resetPasswordToken: resetPasswordToken,
      resetPasswordExpires: resetPasswordExpires,
      role: user.role,
    });

    //construct the verification link

    const verificationLink = `${process.env.BACKEND_URL}/auth/verifyEmail/${updatedUser.resetPasswordToken}`

    // /constructed email


  } catch (err) {
    console.log(err);

    return res.status(500).json({
      message: "Internal Server Error",
    });
  }
}

async function recoverPassword(req, res) {
  try {

  } catch (err) {
    console.log(err);

    return res.status(500).json({
      message: "Internal Server Error",
    });
  }
}

async function updateUser(req, res) {
  try {
    const foundUser = await User.findById(req.params.userId)

    if (!foundUser) {
      return res.status(404).json({ message: 'User Not Found.' })
    }

    const updatedUser = await User.findByIdAndUpdate(req.params.userId, {
      username: req.body.username,
      hashedPassword: await bcrypt.hash(req.body.password, 12),
      email: req.body.email,
      phoneNumber: req.body.phoneNumber,
      role: req.body.role
    }, { returnDocument: 'after', runValidators: true })

    return res.status(200).json(updatedUser)

  } catch (err) { console.log(err) }

}

async function getAllUsers(req, res) {
  try {
    const allUsers = await User.find();
    return res.status(200).json(allUsers);
  } catch (err) { console.log(err) }
}

async function getOneUser(req, res) {
  try {
    const foundUser = await User.findById(req.params.userId);

    if (!foundUser) {
      return res.status(404).json({ message: 'User Not Found.' })
    }

    return res.status(200).json({ foundUser });

  } catch (err) { console.log(err) }
}

async function deleteUser(req, res) {
  try {
    const foundUser = await User.findById(req.params.userId);

    if (!foundUser) {
      return res.status(404).json({ message: 'User Not Found.' })
    }

    await User.findByIdAndDelete(req.params.userId);

    return res.sendStatus(204);

  } catch (err) { console.log(err) }

}


module.exports = {
  signUp,
  signIn,
  verifyUser,
  sendVerificationEmail,
  updateUser,
  getAllUsers,
  getOneUser,
  deleteUser
};
