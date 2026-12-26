
const router = require('express').Router();
const tmdb = require('../controllers/tmdb.controller');
const { verifyJWT } = require('../middleware/auth');
const { requireAdmin } = require('../middleware/role');

/**
 * @swagger
 * tags:
 *   name: TMDB
 *   description: Pencarian dan impor film dari The Movie Database
 */

// Semua endpoint TMDB khusus Admin.
router.use(verifyJWT, requireAdmin);

/**
 * @swagger
 * /tmdb/search:
 *   get:
 *     summary: Mencari film dari TMDB
 *     description: Mencari film berdasarkan kata kunci melalui layanan TMDB. Hanya dapat diakses Admin.
 *     tags: [TMDB]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: query
 *         required: true
 *         schema:
 *           type: string
 *           maxLength: 200
 *         description: Kata kunci pencarian film.
 *         example: Interstellar
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           minimum: 1
 *           maximum: 500
 *           default: 1
 *         description: Nomor halaman hasil pencarian.
 *     responses:
 *       200:
 *         description: Hasil pencarian film berhasil diperoleh.
 *       400:
 *         description: Kata kunci kosong atau melebihi 200 karakter.
 *       401:
 *         description: Token tidak valid atau tidak tersedia.
 *       403:
 *         description: Akses hanya untuk Admin.
 */
router.get('/search', tmdb.search);

/**
 * @swagger
 * /tmdb/popular:
 *   get:
 *     summary: Mendapatkan film populer dari TMDB
 *     description: Mengambil daftar film populer dari TMDB sebagai kandidat impor. Hanya dapat diakses Admin.
 *     tags: [TMDB]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           minimum: 1
 *           maximum: 500
 *           default: 1
 *         description: Nomor halaman daftar film populer.
 *     responses:
 *       200:
 *         description: Daftar film populer berhasil diperoleh.
 *       401:
 *         description: Token tidak valid atau tidak tersedia.
 *       403:
 *         description: Akses hanya untuk Admin.
 */
router.get('/popular', tmdb.popular);

/**
 * @swagger
 * /tmdb/import:
 *   post:
 *     summary: Mengimpor film dari TMDB
 *     description: Mengambil detail film dari TMDB dan menyimpannya ke database CineScope. Admin dapat menentukan genre secara manual jika genre TMDB tidak cocok dengan genre database.
 *     tags: [TMDB]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - tmdb_id
 *             properties:
 *               tmdb_id:
 *                 type: integer
 *                 minimum: 1
 *                 example: 157336
 *                 description: ID film dari TMDB.
 *               genre_id:
 *                 type: integer
 *                 minimum: 1
 *                 nullable: true
 *                 example: 1
 *                 description: ID genre lokal. Opsional jika genre TMDB dapat dicocokkan otomatis.
 *     responses:
 *       201:
 *         description: Film berhasil diimpor dari TMDB.
 *       400:
 *         description: Data film tidak valid, poster atau tanggal rilis tidak tersedia, atau genre tidak ditemukan.
 *       401:
 *         description: Token tidak valid atau tidak tersedia.
 *       403:
 *         description: Akses hanya untuk Admin.
 *       409:
 *         description: Film dengan judul dan tahun rilis yang sama sudah ada.
 */
router.post('/import', tmdb.importMovie);

module.exports = router;
