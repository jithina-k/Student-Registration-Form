import { useState } from "react";

function StudentForm() {

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [age, setAge] = useState("");
    const [course, setCourse] = useState("");
    const [gender, setGender] = useState("");

    const [student, setStudent] = useState(null);

    function handleSubmit(e) {
        e.preventDefault();

        const studentData = {
            name,
            email,
            age,
            course,
            gender
        };

        setStudent(studentData);
    }

    return (
        <div className="container">

            <h2>Student Registration Form</h2>

            <form onSubmit={handleSubmit}>

                
                <label>Student Name:</label>
                <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    required
                />

                
                <label>Email:</label>
                <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    required
                />

                
                <label>Age:</label>
                <input
                    type="number"
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                    placeholder="Enter your age"
                    required
                />

                
                <label>Course:</label>
                <select
                    value={course}
                    onChange={(e) => setCourse(e.target.value)}
                    required
                >
                    <option value="">Select Course</option>
                    <option value="MERN">MERN</option>
                    <option value="Python">Python</option>
                    <option value="Java">Java</option>
                </select>

                
                <label>Gender:</label>

                <div>
                    <input
                        type="radio"
                        name="gender"
                        value="Male"
                        checked={gender === "Male"}
                        onChange={(e) => setGender(e.target.value)}
                    />
                    Male

                    <input
                        type="radio"
                        name="gender"
                        value="Female"
                        checked={gender === "Female"}
                        onChange={(e) => setGender(e.target.value)}
                    />
                    Female
                </div>

               
                <button type="submit">Register</button>

            </form>

           
            {student && (
                <div className="student-card">
                    <h2>Registration Successful!</h2>

                    <p><strong>Name:</strong> {student.name}</p>
                    <p><strong>Email:</strong> {student.email}</p>
                    <p><strong>Age:</strong> {student.age}</p>
                    <p><strong>Course:</strong> {student.course}</p>
                    <p><strong>Gender:</strong> {student.gender}</p>
                </div>
            )}

        </div>
    );
}

export default StudentForm;