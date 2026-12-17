const express = require('express')
const { RegisterAdmin, verifyAdmin, getAdmin, getUsers } = require('../Controller/Admin')
const { authAdmin } = require("../middleware/auth");

const adminRouter = express.Router();
const admin = express.Router();
const jwt = require("jsonwebtoken");

adminRouter.post('/register', RegisterAdmin)
adminRouter.post('/verifyAdmin', verifyAdmin)
adminRouter.get('/getAdmin',authAdmin, getAdmin)
adminRouter.get('/getUsers',authAdmin,getUsers)

admin.get("/check-auth", (req, res) => {
  const token = req.cookies.adminToken;
  if (!token) return res.json({ isAuthenticated: false });

  try {
    const decoded = jwt.verify(token, process.env.SECREAT_KEY);
    if (decoded.role !== "admin") return res.json({ isAuthenticated: false });
    return res.json({ isAuthenticated: true });
  } catch {
    return res.json({ isAuthenticated: false });
  }
});
module.exports = { adminRouter, admin }