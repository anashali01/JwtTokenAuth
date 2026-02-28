import User from "../model/user.model.js";
import bcrypt from "bcrypt"; // bcrypt is imported
import jwt from "jsonwebtoken"; //JWT is imported
import dotenv from "../config/dotenv.js";


const SECRET = dotenv.SECRET;
const userCtl = {
    async login(req, res) {
        try {
            const { email, password } = req.body; // Got Email And Password From Body

            const user = await User.findOne({ email }); //Find One User From its email

            if (!user) {   // If user is not available in database 
                return res.json({ message: "Can't Find User !" });
            }

            const isMatch = await bcrypt.compare(password, user.password); // Compare Both Passwords

            if (!isMatch) {   // If Password is not match
                return res.json({ message: "Password is not match" });
            }

            const token = jwt.sign(    // Assign JWT in cookie
                { id: user._id, role: user.role },
                process.env.SECRET,
                { expiresIn: "1h" }
            );

            res.cookie("token", token, {   // Store in cookie
                httpOnly: true
            });

            return res.json({ message: "Login Success", token });  //Token pass and login successful


        } catch (error) {
            return res.json({ error: "error", message: error.message })
        }
    },
    async createUser(req, res) {
        try {
            req.body.password = await bcrypt.hash(req.body.password, 10);
            const user = await User.create(req.body);
            return res.json({ message: "Add Confirm", success: true, data: user }) // Return Data
        } catch (error) {
            return res.json({ error: "Error", message: error.message }); // Show Error
        }
    },
    async getAllUsers(req, res) {
        try {
            const users = await User.find({});  // Find All Users Data
            return res.json({ message: "Got All User Successful", success: true, data: users }) //Return Data
        } catch (error) {
            return res.json({ error: "Error", message: error.message }); // Show Error
        }
    },
    async getUser(req, res) {
        try {
            const { id } = req.params; // Got User Id From params
            const user = await User.findById(id);  // Find User Data Using Id And Show
            return res.json({ message: "User Got Successful", success: true, data: user }); // Return Data
        } catch (error) {
            return res.json({ error: "Error", message: error.message }); // Show Error
        }
    },

    // Delete Controller 

    async deleteUser(req, res) {
        try {
            const { id } = req.params; // Got User Id From Params

            const user = await User.findByIdAndDelete(id); // Delete User From Database.

            return res.json({ message: "User Delete Successfully", status: true, data: user }); // Show Confirm message

        } catch (error) {

            return res.json({ error: "error", message: error.message }); // If Any Error Occur during delete 

        }
    },

    // Edit Controller 

    async updateUser(req, res) {
        try {
            const { id } = req.params; // Got User Id From Params

            if (req.body.password) { // If User Is Trying To Change Password
                req.body.password = await bcrypt.hash(req.body.password, 10);  // Hash Password Again
            }

            const user = await User.findByIdAndUpdate(id, req.body);  // Update User Data

            return res.json({ message: "User Data Updated.", success: true, data: user }); //Return Data

        } catch (error) {
            return res.json({ error: "error", message: error.message }); // Show Error 
        }
    }
}

export default userCtl;