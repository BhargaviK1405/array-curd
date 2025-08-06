import React, { useState } from 'react'
const Student = () => {
  const [students, setStudents] = useState([]);
  const [id, setId] = useState();
  const [name, setName] = useState();
  const [course, setCourse] = useState();
  const [isUpdateMode, setIsUpdateMode] = useState(false);
  const [editIndex, setEditIndex] = useState(null);
  const [viewedStudent, setViewedStudent] = useState(null);

  const saveStudent = (e)=>{
    e.preventDefault();
//       if (!id || !name || !course) {
//     alert("All fields are required!");
//     return;
//   }
    const newStudent = {id,name,course};
if(isUpdateMode){
     const updatedStudents = [...students];
      updatedStudents[editIndex] = newStudent;
      setStudents(updatedStudents);
      setIsUpdateMode(false);
      setEditIndex(null);
}
else{
setStudents([...students,newStudent]);
}
    
    setId('');
    setName('');
    setCourse('');
    console.log(students);
  };
const editStudent = (index) => {
    const studentToEdit = students[index];
    setId(studentToEdit.id);
    setName(studentToEdit.name);
    setCourse(studentToEdit.course);
    setIsUpdateMode(true);
    setEditIndex(index);
  };
  const deleteStudent = (idToDelete) => {
  const updatedStudents = students.filter((student) => student.id !== idToDelete);
  setStudents(updatedStudents);
};

//   const viewStudent = (idToView) => {
//   const viewStudents = students.filter((student) => student.id === idToView);
// //   setStudents(viewStudents);
// alert("viewed docs is here")
// };

const viewStudent = (student) => {
    setViewedStudent(student);
  };

  return (
    <div className="container">
      <div className="card">
        <div className="card-header">
          <h1>{isUpdateMode ? "Update Student" : "Create Student"}</h1>
        </div>
        <div className="card-body">
          <form onSubmit={saveStudent}>
            <div className="mb-3">
              <label for="exampleId" className="form-label">
                Student Id
              </label>
              <input type="text" 
                   className="form-control"
                   id="id" 
                   name="id"
                   value={id}
                   onChange={(e)=>setId(e.target.value)}
                    required
                    />
            </div>
 <div className="mb-3">
              <label className="form-label">Student Name</label>
              <input
                type="text"
                className="form-control"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
 <div className="mb-3">
              <label className="form-label">Student Course</label>
              <input
                type="text"
                className="form-control"
                value={course}
                onChange={(e) => setCourse(e.target.value)}
                required
              />
            </div>
 <button className="btn btn-primary" type="submit">
              {isUpdateMode ? "Update" : "Save"}
            </button>          </form>
        </div>
 {/* <div>id: {id}</div>
<div>name: {name}</div>
<div>course: {course}</div> */}


      {viewedStudent && (
        <div className="card mt-3">
          <div className="card-header">
            <h2>Viewed Student</h2>
          </div>
          <div className="card-body">
            <p>
              <strong>ID:</strong> {viewedStudent.id}
            </p>
            <p>
              <strong>Name:</strong> {viewedStudent.name}
            </p>
            <p>
              <strong>Course:</strong> {viewedStudent.course}
            </p>
          </div>
        </div>
      )}



      </div>
      <div className="card">
       <div className="card-header">
         <h1>Student List</h1>
       </div>
       <div className="card-body">
          <table class="table table-striped">
            <thead>
                <tr>
                    <th>Id</th>
                    <th>Name</th>
                    <th>Course</th>
                    <th>Actions</th>
                </tr>
            </thead>
            <tbody>
                {
                    students.map((student,index)=> 
                    <tr key={index}>
                        <td>{student.id}</td>
                        <td>{student.name}</td>
                        <td>{student.course}</td>
                        <td>
 <button
                      className="btn btn-primary"
                      style={{ marginRight: 10 }}
                      onClick={() => editStudent(index)}
                    >
                      Update
                    </button>

                    <button
                      className="btn btn-warning"
                      style={{ marginRight: 10 }}
                      onClick={() => viewStudent(student)}
                    >
                      View
                    </button>
                    <button
                      className="btn btn-danger"
                      onClick={() => deleteStudent(student.id)}
                    >
                      Delete
                    </button>

                        </td>
                    </tr>)
                }
            </tbody>
          </table>
       </div>
      </div>
    </div>
  );
};

export default Student;