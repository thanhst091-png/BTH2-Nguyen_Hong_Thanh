
import { pool } from "../services/mysql.js";
// lay danh sach nhan vien
export const nhanvienRepo = {
  getNhanvien: async () => {
    const db = await pool;
    const [rows] = await db.query("SELECT * FROM Nhanvien");
    return rows;
  },
  getNhanVienByMaNV: async (maNV) => {
    const db = await pool;
    // Dùng lệnh WHERE để truy vấn CHÍNH XÁC MaNV
    const [rows] = await db.query("SELECT * FROM NHANVIEN WHERE maNV = ?", [maNV]);
    // Trả về đối tượng đầu tiên hoặc undefined/null nếu không tìm thấy
    return rows[0];
  },
};
