import { newStudent, Student } from "@/lib/types";

const baseURL = "https://chrisestudentapi-h8cwamdna4fzaqdr.westus3-01.azurewebsites.net/api/students";

export const getStudents = async (): Promise<Student[]> => {
    const response = await fetch(baseURL);
    if (!response.ok) {
        throw new Error("Failed to get students");
    }
    const data:Student[] = await response.json();
    return data;
}

export const addStudent = async (newStudent:newStudent): Promise<Student>=>{
    //When senting a POST we need a secodn argument,
    // an Object with 3 things:
    const response = await fetch(baseURL + "/add",{
        //1. Method: "POST" or "PUT" or "DELETE"
        method: "POST",
        //2. Headers: notes about the request
        headers:{
            "Content-Type": "application/json"},
            //3. Body-ody-ody-ody: the data we're sending
            //it has to be text so we JSON.stringify it
            body: JSON.stringify(newStudent)
    })

    if(!response.ok){
        throw new Error("Student didn't get added.")
    }

    const data:Student = await response.json();
    return data;
}