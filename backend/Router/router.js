const express = require('express')
const router = express.Router()
const userController=require('../Controller/userController')
const projectController = require('../Controller/projectController')
const jwtMiddleware = require('../Middleware/jwtMiddleware')
const multerConfig = require('../Middleware/multerMiddleware')

// register
router.post('/register',userController.register)

// login
router.post('/login',userController.login)

// addProjects
// router specific middleware
router.post('/addproject',jwtMiddleware,multerConfig.single('projectImage'),projectController.addProject)

// homeProjects
router.get('/homeProjects',projectController.getHomeProjects)

// allProjects
router.get('/allProjects',jwtMiddleware,projectController.getAllProjects)

// userProjects
router.get('/userProjects',jwtMiddleware,projectController.getUserProjects)

// editUserProject
router.put('/projects/edit/:pid',jwtMiddleware,multerConfig.single('projectImage'),projectController.editUserProject)

// deleteProject
router.delete('/projects/remove/:pid',jwtMiddleware,projectController.deleteProjects)

// getUserDetails
router.get('/userDetails',jwtMiddleware,userController.userDetails)

// updateUserDetails
router.put('/updateUserDetails', jwtMiddleware,multerConfig.single('profile'), userController.updateUserDetails);




module.exports=router