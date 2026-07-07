

const prisma = require("../database/db");


const findUserByMobile = async (mobileNumber) => {
  return await prisma.user.findUnique({
    where: {
      mobileNumber,
    },
  });
};


const createUser = async (data) => {
  return await prisma.user.create({
    data,
  });
};

const getUserByMobile = async (mobileNumber) => {
  return await prisma.user.findUnique({
    where: {
      mobileNumber,
    },
    include: {
      firm: true,
      employee: {
        include: {
          firm: true,
        },
      },
    },
  });
};


const getUserById = async (id) => {
  return await prisma.user.findUnique({
    where: {
      id,
    },
  });
};

const deleteUser = async (id) => {
  return await prisma.user.delete({
    where: {
      id,
    },
  });
};

module.exports = {
  findUserByMobile,
  createUser,
  getUserByMobile,
  getUserById,
  deleteUser,
};