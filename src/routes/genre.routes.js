
const router = require('express').Router();
const genre = require('../controllers/genre.controller');
const { verifyJWT } = require('../middleware/auth');
const { requireAdmin } = require('../middleware/role');

/**
 * @swagger
 * tags:
 *   name: Genres
 *   description: Pengelolaan data genre film
 */

router.use(verifyJWT);

/**
 * @swagger
 * /genres:
 *   get:
 *     summary: Mendapatkan daftar genre
 *     description: Menampilkan semua genre dan mendukung pencarian berdasarkan nama.
 *     tags: [Genres]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *         description: Kata kunci pencarian nama genre.
 *     responses:
 *       200:
 *         description: Daftar genre berhasil diperoleh.
 *       401:
 *         description: Token tidak valid atau tidak tersedia.
 */
router.get('/', genre.list);

/**
 * @swagger
 * /genres:
 *   post:
 *     summary: Menambahkan genre baru
 *     description: Hanya dapat dilakukan oleh Admin.
 *     tags: [Genres]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - nama
 *             properties:
 *               nama:
 *                 type: string
 *                 maxLength: 50
 *                 example: Action
 *     responses:
 *       201:
 *         description: Genre berhasil ditambahkan.
 *       400:
 *         description: Validasi data gagal.
 *       401:
 *         description: Token tidak valid atau tidak tersedia.
 *       403:
 *         description: Akses hanya untuk Admin.
 *       409:
 *         description: Genre sudah ada.
 */
router.post('/', requireAdmin, genre.create);

/**
 * @swagger
 * /genres/{id}:
 *   put:
 *     summary: Memperbarui genre
 *     description: Hanya dapat dilakukan oleh Admin.
 *     tags: [Genres]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID genre yang akan diperbarui.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - nama
 *             properties:
 *               nama:
 *                 type: string
 *                 maxLength: 50
 *                 example: Adventure
 *     responses:
 *       200:
 *         description: Genre berhasil diperbarui.
 *       400:
 *         description: Validasi data atau ID gagal.
 *       401:
 *         description: Token tidak valid atau tidak tersedia.
 *       403:
 *         description: Akses hanya untuk Admin.
 *       404:
 *         description: Genre tidak ditemukan.
 *       409:
 *         description: Genre sudah ada.
 */
router.put('/:id', requireAdmin, genre.update);

/**
 * @swagger
 * /genres/{id}:
 *   delete:
 *     summary: Menghapus genre
 *     description: Hanya dapat dilakukan oleh Admin. Genre yang masih digunakan oleh film tidak dapat dihapus.
 *     tags: [Genres]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID genre yang akan dihapus.
 *     responses:
 *       200:
 *         description: Genre berhasil dihapus.
 *       400:
 *         description: ID genre tidak valid.
 *       401:
 *         description: Token tidak valid atau tidak tersedia.
 *       403:
 *         description: Akses hanya untuk Admin.
 *       404:
 *         description: Genre tidak ditemukan.
 *       409:
 *         description: Genre masih digunakan oleh film.
 */
router.delete('/:id', requireAdmin, genre.remove);

module.exports = router;
