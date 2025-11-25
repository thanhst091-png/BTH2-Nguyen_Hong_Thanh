Use NodeAPI;

CREATE TABLE SINHVIEN(
	maSV varchar(30) PRIMARY KEY,
	TenSV nvarchar(50) NOT NULL,
	GioiTinh nvarchar(30) default N'Nam',
	DiaChi nvarchar(50),
	NgaySinh date
)
INSERT INTO SINHVIEN
VALUES ('diepnh',N'Nguyễn Hoàng Ðiệp', N'Nữ','Hung Yen', '08/26/1984')
INSERT INTO SINHVIEN
VALUES ('nangnth',N'Nguyễn Thi Hải Năng', N'Nữ','Hai Duong', '09/19/1984')
INSERT INTO SINHVIEN
VALUES ('haunv',N'Nguyễn Văn Hậu', N'Nam','Hung Yen', '06/06/1980')
INSERT INTO SINHVIEN
VALUES ('quyetnv',N'Nguyễn Văn Quyết', N'Nam','Ha Noi', '01/6/1987')

DROP TABLE IF EXISTS SINHVIEN;