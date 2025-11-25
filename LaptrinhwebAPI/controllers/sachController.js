import { sachRepo } from "../repositories/sachRepo.js";

// Lấy tất cả sách (hàm đã có)
export const getSach = async (req, res) => {
  try {
    const sach = await sachRepo.getSach();
    res.json(sach);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
// http://localhost:3000/api/sach/ten?TENSACH=Ngu van tap 1
// HTTP GET theo TENSACH 
export const getSachByTenSach = async (req, res) => {
  const tenSach = req.query.TENSACH; // Lấy tham số từ URL query: /api/sach/tentk?TENSACH=ngu%20van
  if (!tenSach) {
    return res.status(400).json({ message: "Thiếu tham số TENSACH" });
  }
  try {
    const sach = await sachRepo.getSachByTenSach(tenSach);
    if (sach.length === 0) {
      return res.status(404).json({ message: "Không tìm thấy sách có tên chứa: " + tenSach });
    }
    res.json(sach);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
//http://localhost:3000/api/sach/tacgia?TACGIA=Nguyen Van A
// HTTP GET theo TACGIA 
export const getSachByTacGia = async (req, res) => {
  const tacGia = req.query.TACGIA; // Lấy tham số từ URL query: /api/sach/tacgia?TACGIA=Nguyễn%20Văn%20A
  if (!tacGia) {
    return res.status(400).json({ message: "Thiếu tham số TACGIA" });
  }
  try {
    const sach = await sachRepo.getSachByTacGia(tacGia);
    if (sach.length === 0) {
      return res.status(404).json({ message: "Không tìm thấy sách của tác giả: " + tacGia });
    }
    res.json(sach);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
//http://localhost:3000/api/sach/nhaxb?NHAXB=NXB Kim Dong
// HTTP GET theo NHAXB 
export const getSachByNhaXB = async (req, res) => {
  const nhaXB = req.query.NHAXB; // Lấy tham số từ URL 
  if (!nhaXB) {
    return res.status(400).json({ message: "Thiếu tham số NHAXB" });
  }
  try {
    const sach = await sachRepo.getSachByNhaXB(nhaXB);
    if (sach.length === 0) {
      return res.status(404).json({ message: "Không tìm thấy sách của NXB: " + nhaXB });
    }
    res.json(sach);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};