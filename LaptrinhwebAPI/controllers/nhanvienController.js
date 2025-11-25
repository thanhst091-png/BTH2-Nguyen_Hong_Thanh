import { nhanvienRepo } from "../repositories/nhanvienRepo.js";

export const getNhanvien = async (req, res) => {
  try {
    const nhanvien = await nhanvienRepo.getNhanvien();
    res.json(nhanvien);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
// lay danh sach nhan vien theo ma nv
export const getNhanVienByMaNV = async (req, res) => {
    // Lấy mã NV từ Route Parameter 
    const maNV = req.params.maNV; 
    
    try {
        // GỌI HÀM REPOSITORY TRUY VẤN CSDL
        const nhanvien = await nhanvienRepo.getNhanVienByMaNV(maNV); 
        
        if (nhanvien) {
            // TRẢ VỀ NHÂN VIÊN TÌM THẤY
            res.json(nhanvien); 
        } else {
            // TRẢ VỀ LỖI 404 NẾU KHÔNG TÌM THẤY
            res.status(404).json({ message: `Nhân viên với mã ${maNV} không tồn tại.` });
        }
    }
    catch (err) {
        res.status(500).json({ message: err.message });
    }
};