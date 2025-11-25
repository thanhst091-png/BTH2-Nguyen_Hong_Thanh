// repositories/sinhvienRepo.js 
import { pool } from "../services/mysql.js";

export const sinhvienRepo = {
  // 1. Lấy sinh viên theo Địa chỉ 
  getSVByDiaChi: async (diaChi) => {
    const db = await pool;
    // Dùng cột DiaChi
    const [rows] = await db.query("SELECT * FROM SINHVIEN WHERE DiaChi LIKE CONCAT('%', ?, '%')", [diaChi]);
    return rows;
  },

  // 2. Lấy sinh viên theo Tên 
  getSVByTen: async (tenSV) => {
    const db = await pool;
    // Dùng cột TenSV
    const [rows] = await db.query("SELECT * FROM SINHVIEN WHERE TenSV LIKE CONCAT('%', ?, '%')", [tenSV]);
    return rows;
  },

  // 3. Lấy sinh viên trên 20 tuổi
  getSVOver20: async () => {
    const db = await pool;
    // Dùng cột NgaySinh
    const sql = `
        SELECT * FROM SINHVIEN 
        WHERE YEAR(CURDATE()) - YEAR(NgaySinh) >= 20
    `;
    const [rows] = await db.query(sql);
    return rows;
  },
};