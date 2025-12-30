import jwt from "jsonwebtoken";
 
export const isAuth = async(req, res, next) =>{

  try {
    const token = req.headers.token;

    if(!token){
      res.status(404).json({
        message:" Not a Valid Token "
      });
    }
    //decode jwt token

    const decodedData = jwt.verify(token,process.env.JWT_SECRET);

    req.usermailid
    
  } catch (error) {
    res.status(500).json({
      message:error.message
    });
  }
}
