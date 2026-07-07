
// controllers/firmController.js

const {
  getAllFirms,
  getFirmByUserId,
  updateFirm,
} = require("../models/firmModel");

const {
  createUser,
} = require("../models/userModel");

const {
  createEmployee,
  getEmployeesByFirm,
  getEmployeeById,
  updateEmployee,
  deleteEmployee,
} = require("../models/employeeModel");

const bcrypt = require("bcryptjs");

const getFirms = async (req, res) => {
  try {
    const firms = await getAllFirms();

    return res.status(200).json({
      success: true,
      data: firms,
    });
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error.",
    });
  }
};

const getEmployees = async (req, res) => {
  try {
    const userId = req.user.userId;

    const firm = await getFirmByUserId(userId);

    if (!firm) {
      return res.status(404).json({
        success: false,
        message: "Firm not found.",
      });
    }

    const employees = await getEmployeesByFirm(firm.firm_id);

    return res.status(200).json({
      success: true,
      totalEmployees: employees.length,
      data: employees,
    });
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error.",
    });
  }
};

const addEmployee = async (req, res) => {
  try {
    const {
      mobileNumber,
      password,
      confirmPassword,
      firstName,
      lastName,
      email,
      gender,
      designation,
      salary,
      joiningDate,
      address,
    } = req.body;

    if (
      !mobileNumber ||
      !password ||
      !confirmPassword ||
      !firstName
    ) {
      return res.status(400).json({
        success: false,
        message: "Required fields are missing.",
      });
    }

    if (password !== confirmPassword) {
      return res.status(400).json({
        success: false,
        message: "Password mismatch.",
      });
    }

    const firm = await getFirmByUserId(req.user.userId);

    if (!firm) {
      return res.status(404).json({
        success: false,
        message: "Firm not found.",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await createUser({
      mobileNumber,
      password: hashedPassword,
      role: "EMPLOYEE",
    });

    await createEmployee({
      userId: user.id,
      firmId: firm.firm_id,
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
      message: "Employee added successfully.",
    });
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error.",
    });
  }
};


const editEmployee = async (req, res) => {
  try {
    const { id } = req.params;

    const employee = await getEmployeeById(id);

    if (!employee) {
      return res.status(404).json({
        success: false,
        message: "Employee not found.",
      });
    }

    await updateEmployee(id, req.body);

    return res.status(200).json({
      success: true,
      message: "Employee updated successfully.",
    });
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error.",
    });
  }
};


const removeEmployee = async (req, res) => {
  try {
    const { id } = req.params;

    const employee = await getEmployeeById(id);

    if (!employee) {
      return res.status(404).json({
        success: false,
        message: "Employee not found.",
      });
    }

    await deleteEmployee(id);

    return res.status(200).json({
      success: true,
      message: "Employee deleted successfully.",
    });
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error.",
    });
  }
};

const editFirmProfile = async (req, res) => {
  try {
    const firm = await getFirmByUserId(req.user.userId);

    if (!firm) {
      return res.status(404).json({
        success: false,
        message: "Firm not found.",
      });
    }

    await updateFirm(firm.firm_id, req.body);

    return res.status(200).json({
      success: true,
      message: "Firm profile updated successfully.",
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
  getFirms,
  getEmployees,
  addEmployee,
  editEmployee,
  removeEmployee,
  editFirmProfile,
};

