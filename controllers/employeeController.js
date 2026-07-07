const {
  getEmployeeByUserId,
  updateEmployee,
} = require("../models/employeeModel");

const getProfile = async (req, res) => {
  try {
    const employee = await getEmployeeByUserId(req.user.userId);

    if (!employee) {
      return res.status(404).json({
        success: false,
        message: "Employee not found.",
      });
    }

    return res.status(200).json({
      success: true,
      data: employee,
    });
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error.",
    });
  }
};

const updateProfile = async (req, res) => {
  try {
    const employee = await getEmployeeByUserId(req.user.userId);

    if (!employee) {
      return res.status(404).json({
        success: false,
        message: "Employee not found.",
      });
    }

    const {
      firstName,
      lastName,
      email,
      gender,
      designation,
      salary,
      joiningDate,
      address,
    } = req.body;

    await updateEmployee(employee.id, {
      firstName,
      lastName,
      email,
      gender,
      designation,
      salary: salary ? Number(salary) : null,
      joiningDate: joiningDate ? new Date(joiningDate) : null,
      address,
    });

    return res.status(200).json({
      success: true,
      message: "Profile updated successfully.",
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
  getProfile,
  updateProfile,
};