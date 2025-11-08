const users = require("../Model/userModel");
const jwt = require('jsonwebtoken')

// register
exports.register = async (req, res) => {
    console.log("inside register function");
    const { username, email, password } = req.body
    try {
        // check the userr already exist or not
        const existingUser = await users.findOne({ email })
        if (existingUser) {
            res.status(406).json("user already exist")
        }
        else {
            const newUser = new users({
                username, email, password, github: "", linkedin: "", profile: ""
            })
            await newUser.save()
            res.status(200).json(newUser)
        }
    }
    catch (err) {
        res.status(401).json(err)
    }
}

// login
exports.login = async (req, res) => {
    console.log("inside register function");
    const { email, password } = req.body
    try {
        // check the userr already exist or not
        const existingUser = await users.findOne({ email, password })
        if (existingUser) {
            // generate token
            const token = jwt.sign({ userId: existingUser._id }, process.env.jwt_secret)
            res.status(200).json({ existingUser, token })
        }
        else {
            res.status(406).json("invalid email/password")
        }
    }
    catch (err) {
        res.status(401).json(err)
    }
}

// getUserDetails
exports.userDetails = async (req, res) => {
    console.log("inside userDetails function");
    const userId = req.payload
    try {
        const userDetails = await users.findOne({ _id: userId })
        res.status(200).json(userDetails)
    } catch (err) {
        res.status(401).json(err)
    }
}

// updateUserDetails
exports.updateUserDetails = async (req, res) => {
    const { github, linkedin, removePhoto } = req.body;
    const userId = req.payload;
    const profile = req.file ? req.file.filename : null;
    try {
        // Initialize updateFields safely
        const updateFields = {};
        if (github !== undefined) updateFields.github = github;
        if (linkedin !== undefined) updateFields.linkedin = linkedin;
        // Handle photo upload
        if (profile) {
            updateFields.profile = profile;
        }
        // Handle photo removal
        if (removePhoto === "true" || removePhoto === true) {
            updateFields.profile = "";
        }
        const updatedUser = await users.findByIdAndUpdate(userId, updateFields, {
            new: true,
        });
        res.status(200).json(updatedUser);
    } catch (err) {
        console.error("Error updating user:", err);
        res.status(500).json({ message: "Error updating user", error: err });
    }
};

