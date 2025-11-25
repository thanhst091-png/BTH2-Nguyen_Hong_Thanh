// controllers/sinhvienController.js
import { sinhvienRepo } from "../repositories/sinhvienRepo.js";

// GET theo Địa chỉ 
//http://localhost:3000/api/sinhvien/diachi?Diachi=...
export const getSVByDiaChi = async (req, res) => {
  const diaChi = req.query.Diachi;
  if (!diaChi) {
    return res.status(400).json({ message: "Thiếu tham số Diachi" });
  }
  try {
    const svList = await sinhvienRepo.getSVByDiaChi(diaChi);
    if (svList.length === 0) {
      return res.status(404).json({ message: "Không tìm thấy sinh viên ở địa chỉ chứa: " + diaChi });
    }
    res.json(svList);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET theo Tên 
//http://localhost:3000/api/sinhvien/ten?TenSV=...
export const getSVByTen = async (req, res) => {
  const tenSV = req.query.TenSV;
  if (!tenSV) {
    return res.status(400).json({ message: "Thiếu tham số TenSV" });
  }
  try {
    const svList = await sinhvienRepo.getSVByTen(tenSV);
    if (svList.length === 0) {
      return res.status(404).json({ message: "Không tìm thấy sinh viên có tên chứa: " + tenSV });
    }
    res.json(svList);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET sinh viên trên 20 tuổi
//http://localhost:3000/api/sinhvien/tren20
export const getSVOver20 = async (req, res) => {
  try {
    const svList = await sinhvienRepo.getSVOver20();
    if (svList.length === 0) {
      return res.status(404).json({ message: "Không tìm thấy sinh viên nào trên 20 tuổi." });
    }
    res.json(svList);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};