import express from 'express'
import { checkAndIncreaseTries, dropIP, insertIP } from '../controllers/account_locking.js'
import { checkAuthToken } from '../middlewares/checkAuthToken.js'

const router = express.Router()

router.post('/insert-ip', insertIP)
router.post('/increase-tries', checkAndIncreaseTries)
router.post('/drop-ip', checkAuthToken, dropIP)

export default router