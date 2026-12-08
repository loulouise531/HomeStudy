jest.setTimeout(30000);
const os = require("os");
const mongoose = require("mongoose");
const { MongoMemoryServer } = require("mongodb-memory-server");
const Assignment = require("../models/Assignment");

let mongoServer;

beforeAll(async () => {
    console.log("STEP 1: Starting MongoDB Memory Server...");
    mongoServer = await MongoMemoryServer.create();
    console.log("STEP 2: MongoDB server started.");
    const mongoUri = mongoServer.getUri();
    console.log("STEP 3: MongoDB URI:", mongoUri);
    console.log("STEP 4: Connecting Mongoose...");

    await mongoose.connect(mongoUri, {
        serverSelectionTimeoutMS: 5000,
        runtimeAdapters: {
            os: os,
        },
    });

  console.log("STEP 5: Mongoose connected successfully!");
}, 15000);

afterAll(async () => {
  await mongoose.disconnect();
  await mongoServer.stop();
});

afterAll(async () => {
    await mongoose.disconnect();
    await mongoServer.stop();
});

describe("Assignment Model Tests", () => {
  const validAssignment = () => ({
    user: new mongoose.Types.ObjectId(),
    title: "COMP229 Project",
    description: "Complete HomeStudy testing",
    courseName: "COMP229",
    dueDate: new Date("2026-12-20"),
  });

  test("should create an assignment with valid data", async () => {
    const assignment = await Assignment.create(validAssignment());

    expect(assignment.title).toBe("COMP229 Project");
    expect(assignment.courseName).toBe("COMP229");
    expect(assignment._id).toBeDefined();
  });

  test("should use default priority and status", async () => {
    const assignment = await Assignment.create(validAssignment());

    expect(assignment.priority).toBe("Medium");
    expect(assignment.status).toBe("Not Started");
  });

  test("should reject an assignment without a title", async () => {
    const data = validAssignment();
    delete data.title;

    await expect(Assignment.create(data)).rejects.toThrow(
      "Assignment title is required"
    );
  });

  test("should reject an assignment without a course name", async () => {
    const data = validAssignment();
    delete data.courseName;

    await expect(Assignment.create(data)).rejects.toThrow(
      "Course name is required"
    );
  });

  test("should reject an assignment without a due date", async () => {
    const data = validAssignment();
    delete data.dueDate;

    await expect(Assignment.create(data)).rejects.toThrow(
      "Due date is required"
    );
  });

  test("should reject an assignment without a user", async () => {
    const data = validAssignment();
    delete data.user;

    await expect(Assignment.create(data)).rejects.toThrow();
  });

  test("should reject an invalid priority", async () => {
    const assignment = new Assignment({
      ...validAssignment(),
      priority: "Urgent",
    });

    await expect(assignment.validate()).rejects.toThrow();
  });

  test("should reject an invalid status", async () => {
    const assignment = new Assignment({
      ...validAssignment(),
      status: "Delayed",
    });

    await expect(assignment.validate()).rejects.toThrow();
  });

  test("should trim whitespace from text fields", async () => {
    const assignment = await Assignment.create({
      ...validAssignment(),
      title: "  COMP229 Project  ",
      courseName: "  COMP229  ",
    });

    expect(assignment.title).toBe("COMP229 Project");
    expect(assignment.courseName).toBe("COMP229");
  });
});
