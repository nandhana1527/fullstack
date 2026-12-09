import express from "express";
import roleMiddleware from "../middleware/roleMiddleware.js";
import authMiddleWare from "../middleware/authmiddleware.js";
import {
    getStudents,
    addStudents,
    updateStudent,
    deleteStudent,
    getProfile,
    registerStudent,
    loginStudent
} from "../controller/StudentController.js";
import validateSchema from "../middleware/validateSchema.js";
import upload from "../middleware/upload.js";

const router = express.Router();
/*
router.get("/profile", authMiddleWare, getProfile)

router.post("/register", validateSchema, registerStudent);

router.post("/login",loginStudent)

router.post("/",authMiddleWare,roleMiddleware("admin","student"),addStudents)

router.get("/", authMiddleWare,getStudents);



/*router.post("/",  upload.single("file"),validateSchema, addStudent);*/

/*router.get("/:id", getStudents); 

router.put("/:id",authMiddleWare,roleMiddleware("admin"), updateStudent);

router.delete("/:id",authMiddleWare,roleMiddleware("admin"), deleteStudent)



// Image upload testing API
router.post("/upload", upload.single("file"), (req, res) => {

    if (!req.file) {
        return res.status(400).json({
            message: "No file uploaded",
            success: false
        });
    }

    return res.status(200).json({
        message: "Image uploaded successfully",
        success: true,
        filename: req.file.filename,
        path: req.file.path
    });
});
*/
router.post("/",addStudents);
router.get("/",getStudents);
router.put("/", updateStudent);
router.delete("/", deleteStudent);
export default router;