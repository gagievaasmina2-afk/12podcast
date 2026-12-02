const express = require('express');
const router = express.Router();
const episodeController = require('../controllers/episodeController');
const authMiddleware = require('../middleware/authMiddleware');




router.get('/', episodeController.getAllEpisodes);
router.get('/:id', episodeController.getEpisodeById);



router.post('/', authMiddleware, episodeController.createEpisode);
router.patch('/:id', authMiddleware, episodeController.updateEpisode);
router.delete('/:id', authMiddleware, episodeController.deleteEpisode);

module.exports = router;
