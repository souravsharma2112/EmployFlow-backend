

const prisma = require("../database/db");


const createEmployee = async (data) => {
  return await prisma.employee.create({
    data,
  });
};


const getEmployeeById = async (id) => {
  return await prisma.employee.findUnique({
    where: {
      id,
    },
    include: {
      user: {
        select: {
          id: true,
          mobileNumber: true,
          role: true,
        },
      },
      firm: {
        select: {
          firm_id: true,
          firmName: true,
          ownerName: true,
        },
      },
    },
  });
};


const getEmployeeByUserId = async (userId) => {
  return await prisma.employee.findUnique({
    where: {
      userId,
    },
    include: {
      user: {
        select: {
          id: true,
          mobileNumber: true,
          role: true,
        },
      },
      firm: {
        select: {
          firm_id: true,
          firmName: true,
          ownerName: true,
          email: true,
          address: true,
        },
      },
    },
  });
};

const getEmployeesByFirm = async (firmId) => {
  return await prisma.employee.findMany({
    where: {
      firmId,
    },
    include: {
      user: {
        select: {
          id: true,
          mobileNumber: true,
          role: true,
        },
      },
    },
    orderBy: {
      createdAt: "desc",
    },
  });
};


const updateEmployee = async (id, data) => {
  return await prisma.employee.update({
    where: {
      id,
    },
    data,
  });
};


const deleteEmployee = async (id) => {
  return await prisma.employee.delete({
    where: {
      id,
    },
  });
};


const countEmployees = async (firmId) => {
  return await prisma.employee.count({
    where: {
      firmId,
    },
  });
};

module.exports = {
  createEmployee,
  getEmployeeById,
  getEmployeeByUserId,
  getEmployeesByFirm,
  updateEmployee,
  deleteEmployee,
  countEmployees,
};
