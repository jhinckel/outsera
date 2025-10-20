const mockPrismaClient = {
    goldenraspberryawards: {
      create: jest.fn(),
      groupBy: jest.fn(),
  },
  $disconnect: jest.fn(),
};

module.exports = {
    PrismaClient: jest.fn(() => mockPrismaClient),
};