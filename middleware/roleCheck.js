const roleCheck = (req,res,next) => {
    if(req.user.role !== "Admin"){  // If Not Admin Than Can't access
        return res.json({message : "Access Denied Admin Can Access This"});
    }
    next();
}


export default roleCheck;