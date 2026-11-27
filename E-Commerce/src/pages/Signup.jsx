import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

function Signup() {
  const navigate = useNavigate();
  const [showOtp, setShowOtp] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate('/login');
  };

  const sendOtp = async () => {
    const res = await fetch('http://localhost:5000/send-otp', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email }),
    });
    if (res.ok) setOtpSent(true);
    else alert('Could not send OTP');
  };

  const verifyOtp = async () => {
    const res = await fetch('http://localhost:5000/verify-otp', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, otp }),
    });
    if (res.ok) navigate('/login');
    else alert('Invalid OTP');
  };

  return (
    <div className="col-md-4 mx-auto">
      <h2>Signup</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          className="form-control mb-2"
          placeholder="Full Name"
          required
        />
        <input
          type="email"
          className="form-control mb-2"
          placeholder="Email"
          required
        />
        <input
          type="password"
          className="form-control mb-2"
          placeholder="Password"
          required
        />
        <button type="submit" className="btn btn-primary w-100 mb-2">
          Signup
        </button>
      </form>

      <button
        type="button"
        className="btn btn-outline-primary w-100 mb-2"
        onClick={() => setShowOtp(true)}
      >
        Signup via OTP
      </button>

      {showOtp && (
        <div className="mb-2">
          <input
            type="email"
            className="form-control mb-2"
            placeholder="Email for OTP"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <button type="button" className="btn btn-primary w-100 mb-2" onClick={sendOtp}>
            Send OTP
          </button>
          {otpSent && (
            <>
              <input
                type="text"
                className="form-control mb-2"
                placeholder="Enter OTP"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
              />
              <button type="button" className="btn btn-primary w-100 mb-2" onClick={verifyOtp}>
                Verify OTP
              </button>
            </>
          )}
        </div>
      )}

      <Link to="/login">Already signed up? Go to Login</Link>
    </div>
  );
}

export default Signup;