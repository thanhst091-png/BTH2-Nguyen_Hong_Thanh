Use NodeAPI;

CREATE TABLE SACH (
MASH VARCHAR(30) PRIMARY KEY,
TENSACH VARCHAR(100),
TACGIA NVARCHAR(100),
NHAXB NVARCHAR(100),
NAMXB int)

INSERT INTO SACH VALUES
('sach01', 'Ngu van tap 1', 'Nguyen Van A', 'NXB Kim Dong', 2001),
('sach02', 'Ngu van tap 2', 'Nguyen Van B', 'NXB Kim Dong', 2013),
('sach03', 'Toan hoc tap 1', 'Nguyen Van C', 'NXB Kim Dong', 2005),
('sach04', 'Toan hoc tap 2', 'Nguyen Van D', 'NXB Kim Dong', 2008),
('sach05', 'Vat ly tap 1', 'Nguyen Van E', 'NXB Kim Dong', 2001);

DROP TABLE IF EXISTS SACH;