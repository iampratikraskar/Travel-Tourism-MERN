// const User = require("../models/User");
import User from "../models/User.js";
// const bcrypt = require("bcryptjs");
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

//user registation
export const register = async (req, res) => {
    try {
        //hashing password
        const salt = bcrypt.genSaltSync(10)
        const hash = bcrypt.hashSync(req.body.password, salt)

        const newUser = new User({
            username: req.body.username,
            email: req.body.email,
            password: hash,
            photo: req.body.photo,
        })
        await newUser.save()
        res.status(200).json({ success: true, message: "Successfully created" })
    } catch (err) {
        res.status(500).json({ success: false, message: "Failed to created. Try Again." })

    }
}

//user login
export const login = async (req, res) => {
    const email = req.body.email
    try {
        const user = await User.findOne({ email })

        //if user doesnt exists 
        if (!user) {
            return res.status(404).json({ success: false, message: "User not found" })
        }
        //if user exits then check password or compare password
        const checkCorrectPassword = await bcrypt.compare(req.body.password, user.password)

        //if password is incorrect
        if (!checkCorrectPassword) {
            return res.status(401).json({ success: false, message: "Incorrect password & email" })
        }
        const { password, role, ...rest } = user._doc

        //create jwt token
        const token = jwt.sign(
            { id: user._id },
            process.env.JWT_SECRET,
            { expiresIn: "7d" }
        );

        //set token in browser cookies and send the response to client
        res.cookie('accessToken', token, {
            httpOnly: true,
            expires: token.expiresIn
        }).status(200).json({ success: true, message: "succesfully login", token, data: { ...rest }, role })
    } catch (err) {
        console.log("LOGIN ERROR:", err);
        res.status(500).json({ success: false, message: err.message })
    }
}
