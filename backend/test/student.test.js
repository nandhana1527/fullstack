/*import mongoose from "mongoose";
import request from "supertest";
import app from "../app.js";
import connectDB from "../config/db.js";
import dotenv from "dotenv";
dotenv.config();
/*
beforeAll(async ()=>{
    await connectDB();
})

afterAll(async()=>{
    await mongoose.disconnect();
})

describe("Student API Testing",()=>{
    test("GET/api/students should return success",async ()=>{
        const response = await request(app).get("/api/student");
        expect(response.status).toBe(200);
        expect(response.body.message).toBe("student api");
    });

    test("GET/api/students should return 401",async ()=>{
        const response = await request(app).get("/api/students");
        expect(response.status).toBe(401);
        
    });

});
*/

/*const agent = request.agent(app);
let studentId;

const testStudent={
    name: "Test student",
    email:"test@gmail.com",
    department: "CSE",
    age: 22,
    password: "test123456",
    imageUrl: "imageUrl",
    imagePublicId: "imagePublicId"
};

beforeAll(async ()=>{
    await connectDB();
    const login= await agent
    .post("/api/students/login")
    .set("Content-Type","application/json; charset=utf-8")
    .send({
        email: process.env.TEST_EMAIL,
        password: process.env.TEST_PASSWORD
    });

    console.log("Login Status:",login.status);
    console.log("Login response:",login.body);
})


import request from"superfast";
import app from "../app.js";
import{
    connectTestDB,
    clearTestDB,
    closeTestDB
} from"./setup.js";
beforeAll(async()=>{
    await connectTestDB();});
beforeEach(async ()=>{await clearTestDB();});
afterAll(async()=>{await closeTestDB();});
 describe("Student API Testing",()=>{
    //test case1
    test("GET students",async()=>{
        const response=await  request(app)
        .get("/api/students");
        expect(response.status).toBe(200);
    });
 })*/



    import request from "supertest";
import app from "../app.js";

import {
    connectTestDB,
    clearTestDB,
    closeTestDB
} from "./setup.js";

beforeAll(async()=>{
    await connectTestDB();
});
beforeEach(async()=>{
    await clearTestDB();
});
afterAll(async()=>{
    await closeTestDB();
});

describe("Student API Testing",()=>{

    test("GET students",async ()=>{

        const response=await request(app)
        .get("/api/students");

        expect(response.statusCode).toBe(200);
    });

    //test case 2
    test("POST student",async()=>{
        const newStudent={
            name:"kanika s",
            email:"kanikas@gmail.com",
            department:"cse",
            age:22,
            password:"kanika",
            imageUrl:"http://example.com/image.jpg",
            imagePublicId:"image123"
        };
        const response=await request(app)
        .post("/api/students")
        .send(newStudent);

        expect(response.statusCode).toBe(201);
        expect(response.body.message).toBe("Student created successfully")
    });

    //test 3
    test("PUT student",async()=>{
        const newStudent={
            name:"kanika s",
            email:"kanikas@gmail.com",
            department:"cse",
            age:22,
            password:"kanika",
            imageUrl:"http://example.com/image.jpg",
            imagePublicId:"image123"
        };
        const response=await request(app)
        .post("/api/students")
        .send(newStudent);
        let studentId=response.body.student._Id
        const updatedStudent={
            name:"kani",
            email:"kani@gmail.com",
            department:"csbs",
            age:22,
            password:"kanika",
            imageUrl:"http://example.com/image.jpg",
            imagePublicId:"image123"
        }

        expect(response.statusCode).toBe(201);
        expect(response.body.message).toBe("Student created successfully")
    });
});