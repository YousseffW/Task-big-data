const mongoose = require('mongoose');
const Student = require('./models/Student');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/university_db';

// 1. CREATE: Add new student documents
async function createStudents() {
  console.log('\n--- 1. CREATE ---');

  const singleStudent = await Student.create({
    name: 'Ahmed Hassan',
    department: 'Computer Science',
    level: 3,
    gpa: 3.4
  });
  console.log('Created single student:', singleStudent);

  const moreStudents = await Student.insertMany([
    {
      name: 'Sara Mohamed',
      department: 'Information Systems',
      level: 2,
      gpa: 3.7
    },
    {
      name: 'Omar Ali',
      department: 'Computer Science',
      level: 4,
      gpa: 3.1
    }
  ]);
  console.log(`Inserted ${moreStudents.length} more students.`);

  return { singleStudent, moreStudents };
}

// 2. READ: Fetch documents from MongoDB
async function readStudents(studentId) {
  console.log('\n--- 2. READ ---');

  const allStudents = await Student.find();
  console.log(`All students (${allStudents.length}):`, allStudents);

  const csStudents = await Student.find({ department: 'Computer Science' });
  console.log(`Computer Science students (${csStudents.length}):`, csStudents);

  const foundById = await Student.findById(studentId);
  console.log('Found student by ID:', foundById);
}

// 3. UPDATE: Modify an existing student document
async function updateStudent(studentId) {
  console.log('\n--- 3. UPDATE ---');

  const updatedStudent = await Student.findByIdAndUpdate(
    studentId,
    { gpa: 3.85, level: 4 },
    { new: true, runValidators: true }
  );
  console.log('Updated student:', updatedStudent);
}

// 4. DELETE: Remove a student document
async function deleteStudent(studentId) {
  console.log('\n--- 4. DELETE ---');

  const deletedStudent = await Student.findByIdAndDelete(studentId);
  console.log('Deleted student:', deletedStudent);

  const remainingStudents = await Student.find();
  console.log(`Remaining students (${remainingStudents.length}):`, remainingStudents);
}

async function runCRUD() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('Connected to MongoDB successfully using Mongoose.');

    // Clear previous sample data so the demo stays clean on repeated runs
    await Student.deleteMany({});

    // Perform all 4 CRUD operations using async/await
    const { singleStudent, moreStudents } = await createStudents();
    await readStudents(singleStudent._id);
    await updateStudent(singleStudent._id);
    await deleteStudent(moreStudents[1]._id);

    console.log('\nAll CRUD operations completed successfully.');
  } catch (error) {
    console.error('Database operation failed:', error.message);
  } finally {
    await mongoose.connection.close();
    console.log('MongoDB connection closed.');
  }
}

runCRUD();
