import{rateLimit} from "express-rate-limit";
const aiRateLimiter=rateLimit({
    //Time limit:1 minute
    windowMs:1 * 60 *1000,
    //Allow only 5 requests
     limit:5,
     //send rate limit information in headers
     standardHeaders:true,
     //disable old haeders
     legacyHeaders:true,
     //Message after reaching the limit
     message:{
        success:false,
        message:"Too many requests from this IP, please try again after a minute"
     }
});
export default aiRateLimiter;