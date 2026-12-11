"use client";

import { addStudent, getStudents } from "@/dataservices/dataservices";
import { newStudent, Student } from "@/lib/types";
import { useEffect, useState, SubmitEvent } from "react";

export default function Home() {
  const [students, setStudents] = useState<Student[]>([]);

  //Message for the user either loading, error, or nothing
  const [message, setMessage] = useState<string>("Loading students");
  const [name, setName] = useState<string>("");
  const [major, setMajor] = useState<string>("");
  const [graduationYear, setGraduationYear] = useState<string>("");

  const loadStudents = async (): Promise<void> => {
    try {
      //We're asking our services for our Student List
      // Then we will save it to our state
      const data = await getStudents();
      setStudents(data);
      setMessage("");
    } catch (error) {
      console.error(error);
      setMessage("Couldn't load the students, please check the console.");
    }
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    loadStudents();
  }, []);

  const handleSubmit = async (
    event: SubmitEvent<HTMLFormElement>,
  ): Promise<void> => {
    event.preventDefault();

    const student: newStudent = {
      name: name,
      major: major,
      graduationYear: Number(graduationYear),
    };
    try {
      const savedStudent = await addStudent(student);
      console.log(savedStudent);
      await loadStudents();
    } catch (error) {
      console.error("Couldn't save the student. check the console");
      setMessage("Couldn't save the student. He's with Jacoozi now<3");
    }
  };

  return (
    <main className="mx-auto w-full max-w-2xl p-8">
      <h1 className="text-2xl font-bold">Students</h1>

      <form onSubmit={handleSubmit} className="mb-4 flez flex-wrap gap-2">
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          required
          className="rounded border border-gray-300 px-3 py-2"
        />

        <input
          type="text"
          placeholder="Major"
          value={major}
          onChange={(event) => setMajor(event.target.value)}
          required
          className="rounded border border-gray-300 px-3 py-2"
        />
        <input
          type="number"
          placeholder="Graduation Year"
          value={graduationYear}
          onChange={(event) => setGraduationYear(event.target.value)}
          required
          className="rounded border border-gray-300 px-3 py-2"
        />
        <button
          type="submit"
          className="rounded bg-blue-600 px-3 py-2 text-white"
        >Save Student</button>
      </form>
      {message !== "" && <p>{message}</p>}
      <ul>
        {students.map((student) => (
          <li
            key={student.id} 
            className="flex justify-between border-t border-gray-300 py-0"
          >
            <strong>{student.name}</strong>
            <span>
              {student.major}, class of {student.graduationYear}
            </span>
          </li>
        ))}
      </ul>
    </main>
  );
}
