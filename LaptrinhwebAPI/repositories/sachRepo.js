
import { pool } from "../services/mysql.js";

export const sachRepo = {
  // Lấy tất cả sách 
  getSach: async () => {
    const db = await pool;
    const [rows] = await db.query("SELECT * FROM SACH");
    return rows;
  },

  // 1. Lấy sách theo TENSACH 
  getSachByTenSach: async (tenSach) => {
    const db = await pool;
    // Sử dụng CONCAT để tìm kiếm chuỗi con
    const [rows] = await db.query("SELECT * FROM SACH WHERE TENSACH LIKE CONCAT('%', ?, '%')", [tenSach]);
    return rows;
  },

  // 2. Lấy sách theo TACGIA
  getSachByTacGia: async (tacGia) => {
    const db = await pool;
    // Tìm kiếm chính xác tên tác giả
    const [rows] = await db.query("SELECT * FROM SACH WHERE TACGIA = ?", [tacGia]);
    return rows;
  },

  // 3. Lấy sách theo NHAXB
  getSachByNhaXB: async (nhaXB) => {
    const db = await pool;
    // Tìm kiếm chính xác tên NXB
    const [rows] = await db.query("SELECT * FROM SACH WHERE NHAXB = ?", [nhaXB]);
    return rows;
  },
};