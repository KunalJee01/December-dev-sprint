import { useState } from 'react'

function App() {
  const [courses, setCourses] = useState([
    {id:1,name:'Mathematics',credit:4,grade:9},
    {id:2,name:'Data Structures',credit:4,grade:10},
  ])
  
  return (
    <>
    <h1>SGPA Calculator | Nit Durgapur</h1>
    <div>
      {courses.map((course)=>(
        <div key={course.id}>
          <p>{course.name}</p>
          <p>{course.credit} Credits • Grade Point: {course.grade}
          </p>
        </div>
      ))}
    </div>
    </>
  )
}

export default App
