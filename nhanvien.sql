Use NodeAPI;

CREATE TABLE NHANVIEN(
	maNV varchar(30) PRIMARY KEY,
    TenNV nvarchar(50) NOT NULL,
	GioiTinh nvarchar(30) default N'Nam',
	NgaySinh date,
	email varchar(30),
	SDT char(30)
)
INSERT INTO NHANVIEN
VALUES ('diepnh', N'Nguyễn Hoàng Ðiệp', N'Nữ', '1984-08-26', 'Diep82003@gmail.com', '0964360105');

INSERT INTO NHANVIEN
VALUES ('nangnth', N'Nguyễn Thi Hải Năng', N'Nữ', '1984-09-19', 'hainangtk1@gmail.com', '0964360105');

INSERT INTO NHANVIEN
VALUES ('haunv', N'Nguyễn Văn Hậu', N'Nam', '1980-06-06', 'Diep82003@gmail.com', '');

INSERT INTO NHANVIEN
VALUES ('quyetnv', N'Nguyễn Văn Quyết', N'Nam', '1987-06-01', 'QuyetICT@gmail.com', '');
