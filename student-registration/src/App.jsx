import StudentForm from "./components/StudentForm";

function App() {
    return (
        <div>
             <style>{`
                body {
                    font-family: Arial, sans-serif;
                    background-color: #f3e8ff;
                    margin: 0;
                    padding: 20px;
                }

                h1 {
                    text-align: center;
                    color: #581c87;
                }

                .container {
                    width: 400px;
                    margin: 30px auto;
                    padding: 25px;
                    background-color: #ffffff;
                    border-radius: 15px;
                    box-shadow: 0 5px 20px rgba(88, 28, 135, 0.15);
                }

                .container h2 {
                    text-align: center;
                    color: #7e22ce;
                }

                label {
                    display: block;
                    margin-top: 15px;
                    margin-bottom: 5px;
                    color: #581c87;
                    font-weight: bold;
                }

                input[type="text"],
                input[type="email"],
                input[type="number"],
                select {
                    width: 100%;
                    padding: 11px;
                    box-sizing: border-box;
                    border: 1px solid #d8b4fe;
                    border-radius: 7px;
                    outline: none;
                }

                input:focus,
                select:focus {
                    border-color: #9333ea;
                    box-shadow: 0 0 5px #d8b4fe;
                }

                input[type="radio"] {
                    accent-color: #9333ea;
                    margin: 15px 5px;
                }

                button {
                    width: 100%;
                    padding: 12px;
                    margin-top: 20px;
                    background-color: #7e22ce;
                    color: white;
                    border: none;
                    border-radius: 7px;
                    font-size: 16px;
                    cursor: pointer;
                }

                button:hover {
                    background-color: #581c87;
                }

                .student-card {
                    margin-top: 25px;
                    padding: 15px;
                    background-color: #f3e8ff;
                    border: 1px solid #d8b4fe;
                    border-radius: 10px;
                    color: #581c87;
                }
            `}</style>
            <h1>Welcome to Student Registration</h1>

            <StudentForm />
        </div>
    );
}

export default App;