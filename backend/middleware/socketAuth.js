import jwt from "jsonwebtoken";

const socketAuth=(socket,next)=>{
    try{
        //Get the cookies from the  connection request
        const cookieHeader=socket.handshake.headers.cookie||"";

        // find the token in the cookies
        const token=cookieHeader
             .split(";")
             .find((item) => item.trim().startsWith("token="))
             ?.split("=")[1];

             // check token
             if(!token){
                return next(new Error("Authentication required"));
             }

             // verify jwt
             const decoded=jwt.verify(
                decodedURIComponent(token),
                process.env.JWT_SECRET
             );
             // store user details
             socket.user=decoded;
             next();

    }
    catch(error){
        next(new Error("Invalid or expired token"));
    }
};
export default socketAuth;