import Image from "next/image";

export default function StudentPage() {
  const student = {
    name: "Thanusree Kammala",
    rollno: "21A91A05B6",
    department: "CSE",
    image: "/marvel-cinematic-universe.jpeg"
  };

  return (
    <div style={{
      maxWidth: "350px",
      margin: "40px auto",
      padding: "20px",
      border: "1px solid #ddd",
      borderRadius: "10px",
      textAlign: "center",
      fontFamily: "Arial"
    }}>
      
      <Image 
        src={student.image} 
        width={150} 
        height={150} 
        alt="Profile Image"
        style={{ borderRadius: "50%" }}
      />

      <h2>{student.name}</h2>
      <p><b>Roll No:</b> {student.rollno}</p>
      <p><b>Department:</b> {student.department}</p>
    </div>
  );
}
