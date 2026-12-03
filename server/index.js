import express from 'express';
import cors from 'cors';
import nodemailer from 'nodemailer';
import mongoose from 'mongoose';

const app = express();
app.use(cors());
app.use(express.json());

await mongoose.connect('mongodb://127.0.0.1:27017/?directConnection=true&serverSelectionTimeoutMS=2000&appName=mongosh+2.13.0/shop');
console.log('MongoDB connected');

const cartSchema = new mongoose.Schema({
  productId: { type: String, required: true, unique: true },
  count: { type: Number, default: 1, min: 1 }
});
const CartItem = mongoose.model('CartItem', cartSchema);

const otps = {};

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: 'anubhavraibatak@gmail.com',
    pass: 'zuur koni ureb pxho' 
  }
});

app.get('/', (req, res) => res.send('Server running'));

app.post('/signup', (req, res) => {
  res.json({ message: 'Signup route' });
});

app.post('/login', (req, res) => {
  res.json({ message: 'Login route' });
});

app.post('/send-otp', async (req, res) => {
  try {
    const { email } = req.body;
    if (!email) return res.status(400).json({ message: 'email is required' });

    const otp = Math.floor(1000 + Math.random() * 9000);
    otps[email] = otp;

    await transporter.sendMail({
      from: 'anubhavraibatak@gmail.com',
      to: email,
      subject: 'Your OTP Code',
      html: `<p>Your OTP code is: ${otp}</p>`
    });

    res.json({ message: 'OTP sent successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Could not send OTP' });
  }
});

app.post('/verify-otp', (req, res) => {
  const { email, otp } = req.body;

  if (otps[email] === Number(otp)) {
    delete otps[email];
    return res.json({ message: 'OTP verified' });
  }
  res.status(400).json({ message: 'Invalid OTP' });
});

app.post('/addtocart', async (req, res) => {
  try {
    const { productId, count = 1 } = req.body;
    if (!productId) {
      return res.status(400).json({ message: 'productId is required' });
    }

    const item = await CartItem.findOneAndUpdate(
      { productId: String(productId) },
      { $inc: { count: Number(count) } },
      { upsert: true, new: true }
    );

    res.json({ message: 'Added to cart', item });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

app.get('/cart', async (req, res) => {
  try {
    const items = await CartItem.find();
    res.json(items);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

app.patch('/cart/:id', async (req, res) => {
  const change = Number(req.body.change); // 1 or -1
  const item = await CartItem.findById(req.params.id);

  if (!item) return res.status(404).json({ message: 'Not found' });
  if (item.count + change < 1) {
    return res.status(400).json({ message: 'Count cannot be less than 1' });
  }

  item.count += change;
  await item.save();
  res.json(item);
});

app.delete('/cart/:id', async (req, res) => {
  await CartItem.findByIdAndDelete(req.params.id);
  res.json({ message: 'Removed' });
});

app.listen(5000, () => console.log('Server running on http://localhost:5000'));