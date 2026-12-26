
const router = require('express').Router();
const auth = require('../controllers/auth.controller');
const { verifyJWT } = require('../middleware/auth');

/**
 * @swagger
 * tags:
 *   name: Authentication
 *   description: Autentikasi dan manajemen sesi pengguna
 */

/**
 * @swagger
 * /auth/register:
 *   post:
 *     summary: Registrasi akun baru
 *     tags: [Authentication]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - nama
 *               - email
 *               - password
 *             properties:
 *               nama:
 *                 type: string
 *                 maxLength: 100
 *                 example: Farhan Arkabima
 *               email:
 *                 type: string
 *                 maxLength: 100
 *                 format: email
 *                 example: farhan@example.com
 *               password:
 *                 type: string
 *                 minLength: 6
 *                 maxLength: 72
 *                 example: rahasia123
 *     responses:
 *       201:
 *         description: Registrasi berhasil
 *       400:
 *         description: Validasi gagal
 *       409:
 *         description: Email sudah terdaftar
 */
router.post('/register', auth.register);

/**
 * @swagger
 * /auth/login:
 *   post:
 *     summary: Login pengguna
 *     tags: [Authentication]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - password
 *             properties:
 *               email:
 *                 type: string
 *                 format: email
 *                 example: farhan@example.com
 *               password:
 *                 type: string
 *                 example: rahasia123
 *     responses:
 *       200:
 *         description: Login berhasil dan menghasilkan JWT
 *       400:
 *         description: Validasi gagal
 *       401:
 *         description: Email atau password salah
 */
router.post('/login', auth.login);

/**
 * @swagger
 * /auth/refresh:
 *   post:
 *     summary: Memperbarui access token
 *     tags: [Authentication]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - refreshToken
 *             properties:
 *               refreshToken:
 *                 type: string
 *                 example: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
 *     responses:
 *       200:
 *         description: Access token berhasil diperbarui
 *       400:
 *         description: Refresh token wajib diisi
 *       401:
 *         description: Refresh token tidak valid atau sesi berakhir
 */
router.post('/refresh', auth.refresh);

/**
 * @swagger
 * /auth/logout:
 *   post:
 *     summary: Logout pengguna
 *     tags: [Authentication]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Logout berhasil
 *       401:
 *         description: Token tidak valid atau tidak tersedia
 */
router.post('/logout', verifyJWT, auth.logout);

module.exports = router;
