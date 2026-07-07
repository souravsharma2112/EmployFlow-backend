// controllers/authController.js

const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const {
  findUserByMobile,
  createUser,
  getUserByMobile,
} = require("../models/userModel");

const {
  createFirm,
  findFirmById,
  getFirmByUserId,
} = require("../models/firmModel");

const {
  createEmployee,
  getEmployeeByUserId,
  getEmployeesByFirm,
} = require("../models/employeeModel");

const register = async (req, res) => {
  try {
    const {
      role,
      mobileNumber,
      password,
      confirmPassword,

      // Firm
      firmName,
      ownerName,
      employeeCount,
      email,
      address,

      // Employee
      firmId,
      firstName,
      lastName,
      gender,
      designation,
      salary,
      joiningDate,
    } = req.body;

    if (
      !role ||
      !mobileNumber ||
      !password ||
      !confirmPassword
    ) {
      return res.status(400).json({
        success: false,
        message: "Required fields are missing.",
      });
    }

    if (password !== confirmPassword) {
      return res.status(400).json({
        success: false,
        message: "Password and Confirm Password do not match.",
      });
    }

    const existingUser = await findUserByMobile(mobileNumber);

    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "Mobile number already registered.",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    if (role === "FIRM") {
      if (
        !firmName ||
        !ownerName ||
        !employeeCount
      ) {
        return res.status(400).json({
          success: false,
          message: "Please fill all required firm fields.",
        });
      }

      const user = await createUser({
        mobileNumber,
        password: hashedPassword,
        role: "FIRM",
      });

      await createFirm({
        userId: user.id,
        firmName,
        ownerName,
        employeeCount: Number(employeeCount),
        email,
        address,
      });

      return res.status(201).json({
        success: true,
        message: "Firm registered successfully.",
      });
    }

    if (role === "EMPLOYEE") {
      if (!firmId || !firstName) {
        return res.status(400).json({
          success: false,
          message: "Please fill all required employee fields.",
        });
      }

      const firm = await findFirmById(firmId);

      if (!firm) {
        return res.status(404).json({
          success: false,
          message: "Firm not found.",
        });
      }

      const user = await createUser({
        mobileNumber,
        password: hashedPassword,
        role: "EMPLOYEE",
      });

      await createEmployee({
        userId: user.id,
        firmId,
        firstName,
        lastName,
        email,
        gender,
        designation,
        salary: salary ? Number(salary) : null,
        joiningDate: joiningDate
          ? new Date(joiningDate)
          : null,
        address,
      });

      return res.status(201).json({
        success: true,
        message: "Employee registered successfully.",
      });
    }

    return res.status(400).json({
      success: false,
      message: "Invalid role.",
    });
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error.",
    });
  }
};


const login = async (req, res) => {
  try {
    const { mobileNumber, password } = req.body;

    if (!mobileNumber || !password) {
      return res.status(400).json({
        success: false,
        message: "Mobile number and password are required.",
      });
    }

    const user = await getUserByMobile(mobileNumber);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "Account not found.",
      });
    }

    const isMatch = await bcrypt.compare(
      password,
      user.password
    );

    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: "Invalid Credentials.",
      });
    }

    let profile = null;

    if (user.role === "FIRM") {
      const firm = await getFirmByUserId(user.id);

      if (!firm) {
        return res.status(404).json({
          success: false,
          message: "Firm profile not found.",
        });
      }

      const employees = await getEmployeesByFirm(firm.firm_id);

      profile = {
        firm,
        employees,
      };
    }

    if (user.role === "EMPLOYEE") {
      const employee = await getEmployeeByUserId(user.id);

      profile = employee;
    }

    const token = jwt.sign(
      {
        userId: user.id,
        role: user.role,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "7d",
      }
    );

    return res.status(200).json({
      success: true,
      message: "Login successful.",
      token,
      role: user.role,
      data: profile,
    });
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error.",
    });
  }
};

module.exports = {
  register,
  login,
};
