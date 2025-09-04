import express from "express";
import cors from "cors";

const app = express();

app.use(express.json());

// ✅ allow frontend (Vite at 5173) to talk to backend
app.use(cors({ origin: "http://localhost:5173", credentials: true }));

// Example login route
app.post("/auth/login", (req, res) => {
  const { email, password } = req.body;

  if (email === "test@example.com" && password === "123456") {
    return res.json({
      success: true,
      user: { id: "1", name: "Test User", email, isAdmin: false }
    });
  }

  return res.json({ success: false });
});

app.listen(5000, () => {
  console.log("✅ Server running on http://localhost:5000");
});
