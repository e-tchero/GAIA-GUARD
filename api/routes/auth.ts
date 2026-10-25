/**
 * This is a user authentication API route demo.
 * Handle user registration, login, token management, etc.
 */
import { Router, type Request, type Response } from 'express'

const router = Router()

// Every handler here has to answer the request. Leaving these empty made
// /api/auth/* hang until the client timed out.

/**
 * User registration
 * POST /api/auth/register
 */
router.post('/register', async (req: Request, res: Response): Promise<void> => {
  res.status(501).json({
    success: false,
    message: 'Registration is not implemented yet. No user store is configured.',
  })
})

/**
 * User login
 * POST /api/auth/login
 */
router.post('/login', async (req: Request, res: Response): Promise<void> => {
  res.status(501).json({
    success: false,
    message: 'Login is not implemented yet. No user store is configured.',
  })
})

/**
 * User logout
 * POST /api/auth/logout
 */
router.post('/logout', async (req: Request, res: Response): Promise<void> => {
  res.status(501).json({
    success: false,
    message: 'Logout is not implemented yet. No session store is configured.',
  })
})

export default router
