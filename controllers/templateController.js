// Controller functions — logic added during the round

const getAll = async (req, res) => {
  try {
    res.status(200).json({ message: 'Not implemented yet' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const getById = async (req, res) => {
  try {
    res.status(200).json({ message: 'Not implemented yet' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const create = async (req, res) => {
  try {
    res.status(201).json({ message: 'Not implemented yet' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const update = async (req, res) => {
  try {
    res.status(200).json({ message: 'Not implemented yet' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const remove = async (req, res) => {
  try {
    res.status(200).json({ message: 'Not implemented yet' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = {
  getAll,
  getById,
  create,
  update,
  remove,
};