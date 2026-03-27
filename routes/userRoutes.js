const router = require('express').Router()

const { userSignUp, fetchUsers, updateUserProfile } = require('../controllers/userController')
const {upload} = require('../middlewares/multer')

router.post('/user', userSignUp)
router.get('/users', fetchUsers);
router.put('/userProfile/:_id', upload.single('profilePicture', 1), updateUserProfile)

module.exports = router 