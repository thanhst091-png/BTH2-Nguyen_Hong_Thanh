
import express from "express";
import { getUsers } from "../controllers/userController.js";
import { getNhanvien, getNhanVienByMaNV } from "../controllers/nhanvienController.js";
import { getSach, getSachByTenSach, getSachByTacGia, getSachByNhaXB } from "../controllers/sachController.js";
import { getSVByDiaChi, getSVByTen, getSVOver20 } from "../controllers/sinhvienController.js"; 

const router = express.Router();

router.get("/", (req, res) => {
    res.json({ message: "Welcome to API route" });
});

// -----------------------users---------------------------
router.get("/users/", getUsers);

// -----------------------nhanvien---------------------------
router.get("/nhanvien/", getNhanvien);
router.get("/nhanvien/:maNV", getNhanVienByMaNV);

// -----------------------sach (Bổ sung các endpoint tìm kiếm)---------------------------
// Route: GET /api/sach (Lấy tất cả)
router.get("/sach/", getSach);

// Route: GET /api/sach/ten?TENSACH=...
router.get("/sach/ten", getSachByTenSach); 

// Route: GET /api/sach/tacgia?TACGIA=...
router.get("/sach/tacgia", getSachByTacGia);

// Route: GET /api/sach/nhaxb?NHAXB=...
router.get("/sach/nhaxb", getSachByNhaXB);
// -----------------------sinhvien---------------------------
// Route: GET /api/sinhvien/diachi?Diachi=...
router.get("/sinhvien/diachi", getSVByDiaChi);

// Route: GET /api/sinhvien/ten?TenSV=...
router.get("/sinhvien/ten", getSVByTen);

// Route: GET /api/sinhvien/tren20
router.get("/sinhvien/tren20", getSVOver20);
export default router;