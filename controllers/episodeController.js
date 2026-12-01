const Episode = require('../models/Episode');

exports.getAllEpisodes = async (req, res) => {
  try {
    const episodes = await Episode.find();
    res.json(episodes);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getEpisodeById = async (req, res) => {
  try {
    const episode = await Episode.findById(req.params.id);
    if (!episode) {
      return res.status(404).json({ message: 'Выпуск не найден' });
    }
    res.json(episode);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.createEpisode = async (req, res) => {
  try {
    const { title, description, cover, audioUrl, duration, userId } = req.body;
    const episode = await Episode.create({
      title,
      description,
      cover,
      audioUrl,
      duration,
      userId: req.user ? req.user.id : userId,
    });
    res.status(201).json(episode);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateEpisode = async (req, res) => {
  try {
    const episode = await Episode.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    if (!episode) {
      return res.status(404).json({ message: 'Выпуск не найден' });
    }
    res.json(episode);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.deleteEpisode = async (req, res) => {
  try {
    const episode = await Episode.findByIdAndDelete(req.params.id);
    if (!episode) {
      return res.status(404).json({ message: 'Выпуск не найден' });
    }
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
