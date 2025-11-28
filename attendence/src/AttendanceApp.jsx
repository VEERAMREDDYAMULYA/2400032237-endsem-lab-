import React, { useReducer } from "react";

// Initial Student List
const initialState = [
    { id: 1, name: "Amulya", status: "absent" },
    { id: 2, name: "Rahul", status: "absent" },
    { id: 3, name: "Priya", status: "absent" }
];

// Reducer Logic
function attendanceReducer(state, action) {
    switch (action.type) {
        case "MARK_PRESENT":
            return state.map((student) =>
                student.id === action.id ? { ...student, status: "present" } : student
            );

        case "MARK_ABSENT":
            return state.map((student) =>
                student.id === action.id ? { ...student, status: "absent" } : student
            );

        case "UPDATE_STATUS":
            return state.map((student) =>
                student.id === action.id ? { ...student, status: action.status } : student
            );

        default:
            return state;
    }
}

// Main Component
export default function AttendanceApp() {
    const [students, dispatch] = useReducer(attendanceReducer, initialState);

    return (
        <div style={{ padding: "20px" }}>
            <h2>Classroom Attendance App</h2>

            {students.map((stu) => (
                <div key={stu.id} style={{ marginBottom: "12px" }}>
                    <strong>{stu.name}</strong>

                    <button
                        style={{ marginLeft: "10px" }}
                        onClick={() => dispatch({ type: "MARK_PRESENT", id: stu.id })}
                    >
                        Mark Present
                    </button>

                    <button
                        style={{ marginLeft: "10px" }}
                        onClick={() => dispatch({ type: "MARK_ABSENT", id: stu.id })}
                    >
                        Mark Absent
                    </button>

                    <button
                        style={{ marginLeft: "10px" }}
                        onClick={() =>
                            dispatch({
                                type: "UPDATE_STATUS",
                                id: stu.id,
                                status: stu.status === "present" ? "absent" : "present"
                            })
                        }
                    >
                        Toggle Status
                    </button>
                </div>
            ))}

            <hr />

            {/* Final Attendance Table */}
            <h3>Final Attendance</h3>
            <table border="1" cellPadding="10">
                <thead>
                    <tr>
                        <th>Student</th>
                        <th>Status</th>
                    </tr>
                </thead>

                <tbody>
                    {students.map((stu) => (
                        <tr key={stu.id}>
                            <td>{stu.name}</td>
                            <td
                                style={{
                                    color: stu.status === "present" ? "green" : "red",
                                    fontWeight: "bold"
                                }}
                            >
                                {stu.status}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
