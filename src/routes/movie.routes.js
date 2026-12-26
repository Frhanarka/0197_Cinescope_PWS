
const router = require('express').Router();
const movie = require('../controllers/movie.controller');
const { verifyJWT } = require('../middleware/auth');
const { requireAdmin } = require('../middleware/role');

/**
 * @swagger
 * tags:
 *   name: Movies
 *   description: Pengelolaan data film CineScope
 */

// Semua endpoint movies membutuhkan JWT.
router.use(verifyJWT);

/**
 * @swagger
 * /movies:
 *   get:
 *     summary: Mendapatkan daftar film
 *     description: Menampilkan daftar film dengan urutan rating tertinggi. Mendukung pencarian judul, filter genre, dan pagination.
 *     tags: [Movies]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *         description: Pencarian berdasarkan judul film.
 *       - in: query
 *         name: genre_id
 *         schema:
 *           type: integer
 *         description: Filter berdasarkan ID genre.
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           minimum: 1
 *         description: Nomor halaman.
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *         description: Jumlah film per halaman.
 *     responses:
 *       200:
 *         description: Daftar film berhasil diperoleh.
 *       400:
 *         description: Parameter tidak valid.
 *       401:
 *         description: Token tidak valid atau tidak tersedia.
 */
router.get('/', movie.list);

/**
 * @swagger
 * /movies/{id}:
 *   get:
 *     summary: Mendapatkan detail film
 *     tags: [Movies]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID film.
 *     responses:
 *       200:
 *         description: Detail film berhasil diperoleh.
 *       400:
 *         description: ID film tidak valid.
 *       401:
 *         description: Token tidak valid atau tidak tersedia.
 *       404:
 *         description: Film tidak ditemukan.
 */
router.get('/:id', movie.detail);

/**
 * @swagger
 * /movies:
 *   post:
 *     summary: Menambahkan film baru
 *     description: Hanya dapat dilakukan oleh Admin.
 *     tags: [Movies]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - judul
 *               - sinopsis
 *               - tahun_rilis
 *               - rating
 *               - genre_id
 *             properties:
 *               judul:
 *                 type: string
 *               sinopsis:
 *                 type: string
 *               tahun_rilis:
 *                 type: integer
 *               rating:
 *                 type: number
 *               poster_url:
 *                 type: string
 *                 nullable: true
 *               genre_id:
 *                 type: integer
 *     responses:
 *       201:
 *         description: Film berhasil ditambahkan.
 *       400:
 *         description: Data film atau genre tidak valid.
 *       401:
 *         description: Token tidak valid atau tidak tersedia.
 *       403:
 *         description: Akses hanya untuk Admin.
 *       409:
 *         description: Film dengan judul dan tahun yang sama sudah ada.
 */
router.post('/', requireAdmin, movie.create);

/**
 * @swagger
 * /movies/{id}:
 *   put:
 *     summary: Memperbarui data film
 *     description: Hanya dapat dilakukan oleh Admin.
 *     tags: [Movies]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID film.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - judul
 *               - sinopsis
 *               - tahun_rilis
 *               - rating
 *               - genre_id
 *             properties:
 *               judul:
 *                 type: string
 *               sinopsis:
 *                 type: string
 *               tahun_rilis:
 *                 type: integer
 *               rating:
 *                 type: number
 *               poster_url:
 *                 type: string
 *                 nullable: true
 *               genre_id:
 *                 type: integer
 *     responses:
 *       200:
 *         description: Film berhasil diperbarui.
 *       400:
 *         description: Data film atau genre tidak valid.
 *       401:
 *         description: Token tidak valid atau tidak tersedia.
 *       403:
 *         description: Akses hanya untuk Admin.
 *       404:
 *         description: Film tidak ditemukan.
 */
router.put('/:id', requireAdmin, movie.update);

/**
 * @swagger
 * /movies/{id}:
 *   delete:
 *     summary: Menghapus film
 *     description: Hanya dapat dilakukan oleh Admin. Watchlist dan ulasan terkait film ikut terhapus melalui CASCADE.
 *     tags: [Movies]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID film.
 *     responses:
 *       200:
 *         description: Film berhasil dihapus.
 *       400:
 *         description: ID film tidak valid.
 *       401:
 *         description: Token tidak valid atau tidak tersedia.
 *       403:
 *         description: Akses hanya untuk Admin.
 *       404:
 *         description: Film tidak ditemukan.
 */
router.delete('/:id', requireAdmin, movie.remove);

module.exports = router;
