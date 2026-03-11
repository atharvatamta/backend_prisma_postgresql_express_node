import bcrypt from "bcryptjs";
import { prisma } from "../config/db.js";
import { generateToken } from "../utils/generateToke.js";

const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        error: "Please provide all fields: name, email, password",
      });
    }

    //check if user already exists
    const userExists = await prisma.user.findUnique({
      where: { email: email }, // email sent in the request shouldnt be same as an email in database
    });
    if (userExists) {
      return res.status(400).json({
        error: "user already exists with this email",
      });
    }

    //hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    //Create User
    const user = await prisma.user.create({
      data: {
        name: name,
        email: email,
        password: hashedPassword,
      },
    });

    const token = generateToken(user.id, res);

    return res.status(201).json({
      status: "success",
      data: {
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
        },
        token,
      },
    });
  } catch (error) {
    console.error("Register Error:", error.message);
    return res.status(500).json({
      error: "Internal server error during registration",
    });
  }
};

const login = async (req, res) => {
  const { email, name, password,id } = req.body;
  const userExistsWithEmail = await prisma.user.findUnique({
    where: { email: email },
  });

  //check if user email exists already for him to login

  if (!userExistsWithEmail) {
    return res
      .status(400)
      .json({ error: " User does not exist with this email" });
  }

  //verify the password
  const isPasswordValid = await bcrypt.compare(
    password,
    userExistsWithEmail.password,
  );
  if (!isPasswordValid) {
    return res.status(401).json({ error: "Invalid password" });
  }
  // generate JWT TOKEN if pass is valid
  const token = generateToken(userExistsWithEmail.id, res);

  return res.status(201).json({
    status: "success",
    message: "login successful",
    data: {
      userExistsWithEmail: {
        id: userExistsWithEmail.id,
        name: userExistsWithEmail.name,
        email: userExistsWithEmail.email,
      },
      token,
    },
  });
};

const logout = async (req, res) => {
  //removing the cookie with the jwt token from the clients browser
  res.cookie("jwt", "", {
    httpOnly: true,
    expires: new Date(0),
  });
  res.status(200).json({
    status: "success",
    message: "logged out successfully",
  });
};
export { register, login, logout };
