// ============================================
// STUDENT MANAGEMENT SYSTEM - MAIN CODE
// ============================================

// Data structure to store students
let students = [];
let studentIdCounter = 1;

// Function to log messages to both console and webpage
function logMessage(message, type = 'normal') {
    const timestamp = new Date().toLocaleTimeString();
    const prefix = type === 'error' ? '❌ ERROR' : type === 'success' ? '✅ SUCCESS' : 'ℹ️  INFO';
    const fullMessage = `[${timestamp}] ${prefix}: ${message}`;
    
    console.log(fullMessage);
    
    const output = document.getElementById('output');
    const line = document.createElement('div');
    
    if (type === 'error') {
        line.style.color = '#ff6b6b';
    } else if (type === 'success') {
        line.style.color = '#51cf66';
    } else {
        line.style.color = '#0f0';
    }
    
    line.textContent = fullMessage;
    output.appendChild(line);
    output.scrollTop = output.scrollHeight;
}

// Function to display header
function displayHeader() {
    console.clear();
    const header = `
╔════════════════════════════════════════╗
║   🎓 STUDENT MANAGEMENT SYSTEM 🎓      ║
║     Console-Based Application          ║
╚════════════════════════════════════════╝
    `;
    console.log(header);
    logMessage('System initialized successfully', 'success');
}

// Function to display menu
function displayMenu() {
    const menu = `
════════════════════════════════════════
                   MENU
════════════════════════════════════════
1️⃣  Add New Student
2️⃣  View All Students
3️⃣  Search Student by ID
4️⃣  Exit System
════════════════════════════════════════
    `;
    console.log(menu);
}

// Function to add a new student
function addStudent(name, rollNumber, email, grade) {
    // Validation
    if (!name || !rollNumber || !email || !grade) {
        logMessage('All fields are required!', 'error');
        return false;
    }

    if (typeof name !== 'string' || name.trim() === '') {
        logMessage('Name must be a valid string!', 'error');
        return false;
    }

    if (typeof rollNumber !== 'string' || rollNumber.trim() === '') {
        logMessage('Roll number must be a valid string!', 'error');
        return false;
    }

    // Check if roll number already exists
    if (students.some(student => student.rollNumber === rollNumber)) {
        logMessage(`Roll number ${rollNumber} already exists!`, 'error');
        return false;
    }

    // Create new student object
    const student = {
        id: studentIdCounter++,
        name: name.trim(),
        rollNumber: rollNumber.trim(),
        email: email.trim(),
        grade: grade.toString().toUpperCase(),
        dateAdded: new Date().toLocaleString()
    };

    students.push(student);
    logMessage(`Student "${student.name}" (Roll: ${student.rollNumber}) added successfully!`, 'success');
    return true;
}

// Function to view all students
function viewAllStudents() {
    if (students.length === 0) {
        logMessage('No students found in the system!', 'error');
        return;
    }

    console.log('\n╔═══════════════════════════════════════════════════════════════════════╗');
    console.log('║                        ALL REGISTERED STUDENTS                         ║');
    console.log('╚═══════════════════════════════════════════════════════════════════════╝\n');

    students.forEach((student, index) => {
        const studentInfo = `
ID: ${student.id}
├─ Name: ${student.name}
├─ Roll Number: ${student.rollNumber}
├─ Email: ${student.email}
├─ Grade: ${student.grade}
└─ Date Added: ${student.dateAdded}
        `;
        console.log(studentInfo);
    });

    logMessage(`Total students: ${students.length}`, 'success');
}

// Function to search student by ID
function searchStudentById(id) {
    // Validation
    if (isNaN(id) || id <= 0) {
        logMessage('Please enter a valid student ID!', 'error');
        return null;
    }

    const student = students.find(s => s.id === parseInt(id));

    if (!student) {
        logMessage(`Student with ID ${id} not found!`, 'error');
        return null;
    }

    console.log('\n╔═══════════════════════════════════════════════════════════════════════╗');
    console.log('║                        STUDENT FOUND                                   ║');
    console.log('╚═══════════════════════════════════════════════════════════════════════╝\n');

    const studentInfo = `
ID: ${student.id}
├─ Name: ${student.name}
├─ Roll Number: ${student.rollNumber}
├─ Email: ${student.email}
├─ Grade: ${student.grade}
└─ Date Added: ${student.dateAdded}
    `;
    console.log(studentInfo);
    logMessage(`Student found: ${student.name}`, 'success');
    return student;
}

// Function to search student by roll number
function searchStudentByRoll(rollNumber) {
    const student = students.find(s => s.rollNumber.toLowerCase() === rollNumber.toLowerCase());

    if (!student) {
        logMessage(`Student with roll number ${rollNumber} not found!`, 'error');
        return null;
    }

    logMessage(`Student found: ${student.name} (ID: ${student.id})`, 'success');
    return student;
}

// Function to delete a student
function deleteStudent(id) {
    const index = students.findIndex(s => s.id === parseInt(id));

    if (index === -1) {
        logMessage(`Student with ID ${id} not found!`, 'error');
        return false;
    }

    const deletedStudent = students[index];
    students.splice(index, 1);
    logMessage(`Student "${deletedStudent.name}" deleted successfully!`, 'success');
    return true;
}

// Function to update student information
function updateStudent(id, updates) {
    const student = students.find(s => s.id === parseInt(id));

    if (!student) {
        logMessage(`Student with ID ${id} not found!`, 'error');
        return false;
    }

    if (updates.name) student.name = updates.name;
    if (updates.email) student.email = updates.email;
    if (updates.grade) student.grade = updates.grade.toUpperCase();

    logMessage(`Student "${student.name}" updated successfully!`, 'success');
    return true;
}

// Interactive menu function
function startInteractiveMenu() {
    displayHeader();
    
    let running = true;
    while (running) {
        displayMenu();
        
        const choice = prompt('Enter your choice (1-4):');

        switch(choice) {
            case '1':
                // Add student
                console.log('\n📝 ADD NEW STUDENT\n');
                const name = prompt('Enter student name:');
                if (!name) break;
                
                const rollNumber = prompt('Enter roll number:');
                if (!rollNumber) break;
                
                const email = prompt('Enter email:');
                if (!email) break;
                
                const grade = prompt('Enter grade (A/B/C/D/F):');
                if (!grade) break;

                addStudent(name, rollNumber, email, grade);
                break;

            case '2':
                // View all students
                console.log('\n📋 VIEW ALL STUDENTS\n');
                viewAllStudents();
                break;

            case '3':
                // Search student
                console.log('\n🔍 SEARCH STUDENT\n');
                const searchChoice = prompt('Search by:\n1. Student ID\n2. Roll Number\nEnter choice (1-2):');

                if (searchChoice === '1') {
                    const id = prompt('Enter student ID:');
                    searchStudentById(id);
                } else if (searchChoice === '2') {
                    const roll = prompt('Enter roll number:');
                    searchStudentByRoll(roll);
                } else {
                    logMessage('Invalid choice!', 'error');
                }
                break;

            case '4':
                // Exit
                console.log('\n👋 Thank you for using Student Management System!\n');
                logMessage('System exited successfully', 'success');
                running = false;
                break;

            default:
                logMessage('Invalid choice! Please enter 1-4.', 'error');
        }
    }
}

// Function to start the system
function startSystem() {
    startInteractiveMenu();
}

// Function to clear output
function clearOutput() {
    document.getElementById('output').innerHTML = '<span style="color: #888;">[Output cleared]</span>';
    console.clear();
}

// Function to load demo data
function showDemoData() {
    clearOutput();
    logMessage('Loading demo data...', 'success');
    
    addStudent('Aman Kumar', 'CS001', 'aman@school.com', 'A');
    addStudent('Priya Singh', 'CS002', 'priya@school.com', 'A');
    addStudent('Rahul Sharma', 'CS003', 'rahul@school.com', 'B');
    addStudent('Ananya Patel', 'CS004', 'ananya@school.com', 'A');
    addStudent('Rohan Verma', 'CS005', 'rohan@school.com', 'C');
    
    logMessage('Demo data loaded! Check console for details.', 'success');
    viewAllStudents();
}

// Display initial message
window.addEventListener('load', () => {
    logMessage('✨ Welcome to Student Management System! Click "Start System" to begin.', 'success');
});
