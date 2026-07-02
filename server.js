require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const notFound = require('./middlewares/notFound');
const errorHandler = require('./middlewares/errorHandler');
const templateRoutes = require('./routes/templateRoutes');
const app = express();

app.use(express.json());
app.use(cors());

connectDB();

app.get('/', (req, res) => {
  res.send('API is running...');
});
app.use('/api/templates', templateRoutes);
app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));