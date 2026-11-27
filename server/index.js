import express from 'express';
import cors from 'cors';
import nodemailer from 'nodemailer';

const app = express();
app.use(cors());
app.use(express.json());
const otps = {}
const cart = {}

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: 'anubhavraibatak@gmail.com',
    pass: 'zuur koni ureb pxho'
  } } )


app.get('/', (req, res) => res.send('Server running'));

app.post('/signup', (req, res) => {
  res.json({ message: 'Signup route' });
});

app.post('/send-otp', async (req, res) => {
  const { email } = req.body;
  const otp = Math.floor(1000 + Math.random() * 9000);
  console.log(otp);
  otps[email] = otp;
  await transporter.sendMail({
    from: 'anubhavraibatak@gmail.com',
    to: email ,
    subject: 'Your OTP Code',
    html : `<p>Your OTP code is: ${otp}</p>`
});
  res.json({ message: 'OTP sent successfully' });
});

app.post('/verify-otp', (req, res) => {
  const { email, otp } = req.body;

  if (otps[email] === Number(otp)) {
    delete otps[email]; 
    return res.json({ message: 'OTP verified' });
  }
  res.status(400).json({ message: 'Invalid OTP' });
});

app.post('/add-to-cart', (req, res) => {
  const { id } = req.body;
  cart[id] = (cart[id] || 0) + 1;
  res.json({ message: 'Added to cart', id, count: cart[id] });
});

app.get('/cart', (req, res) => {
  res.json(cart);
});

app.post('/login', (req, res) => {
  res.json({ message: 'Login route' });
});

app.listen(5000, () => console.log('Server running on http://localhost:5000'));