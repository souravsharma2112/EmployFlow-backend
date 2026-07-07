const prisma = require("../database/db");


const createFirm = async (data) => {
  return await prisma.firm.create({
    data,
  });
};


const findFirmById = async (firm_id) => {
  return await prisma.firm.findUnique({
    where: {
      firm_id,
    },
  });
};

const getFirmByUserId = async (userId) => {
  return await prisma.firm.findUnique({
    where: {
      userId,
    },
  });
};


const getAllFirms = async () => {
  return await prisma.firm.findMany({
    select: {
      firm_id: true,
      firmName: true,
      ownerName: true,
      employeeCount: true,
      email: true,
      address: true,
    },
    orderBy: {
      firmName: "asc",
    },
  });
};

const getFirmDetails = async (firm_id) => {
  return await prisma.firm.findUnique({
    where: {
      firm_id,
    },
    include: {
      employees: {
        include: {
          user: {
            select: {
              mobileNumber: true,
            },
          },
        },
      },
    },
  });
};


const updateFirm = async (firm_id, data) => {
  return await prisma.firm.update({
    where: {
      firm_id,
    },
    data,
  });
};


const deleteFirm = async (firm_id) => {
  return await prisma.firm.delete({
    where: {
      firm_id,
    },
  });
};

module.exports = {
  createFirm,
  findFirmById,
  getFirmByUserId,
  getAllFirms,
  getFirmDetails,
  updateFirm,
  deleteFirm,
};
