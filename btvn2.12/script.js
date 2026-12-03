//BÀI 1: Quản lý sinh viên
//1. dùng alert() hiển thị thông báo
// alert("BÀI TẬP VỀ NHÀ NGÀY 2/12/2026");

//2. khai báo các biến
let hoTen = "LÊ QUÝ NAM";
let tuoi = 25;
let maSv = "Student1318492";
let diemTb = 7.5;
let dangHoc = true;

//3. in thông tin sinh viên
console.log("=====Thông tin sinh viên=====");
console.log("Họ và tên: ", hoTen);
console.log("Tuổi: ", tuoi);
console.log("Mã sinh viên: ", maSv);
console.log("Điểm trung bình: ", diemTb);
console.log("Trạng thái đang học: ", dangHoc);

//4.tính tuổi sau 5 năm
let sum = tuoi + 5;
console.log("Tuổi của sinh viên sau 5 năm là: ", sum);

//5. kiểm tra kiểu dữ liệu
console.log("=====kiểu dữ liệu của các biến=====");
console.log("hoTen: ", typeof hoTen);
console.log("tuoi: ", typeof tuoi);
console.log("maSv: ", typeof maSv);
console.log("diemTb: ", typeof diemTb);
console.log("dangHoc: ", typeof dangHoc);

//BÀI 2: tính tiền mua hàng
//1. khai báo

console.log("=====BÀI 2: Chương trình tính tiền mua hàng=====")
let giaBanPhim = 350000, slBanPhim = 2;
let giaChuot = 200000, slChuot = 1;
let giaTaiNghe = 500000, slTaiNghe = 1;

//2. tính tổng tiền và hóa đơn;
let tienBanPhim = giaBanPhim * slBanPhim;
let tienChuot = giaChuot * slChuot;
let tienTainghe = giaTaiNghe * slTaiNghe;
let tongHoaDon = tienBanPhim + tienChuot + tienTainghe;

//3. điều kiện
let tienGiamGia = 0;
if(tongHoaDon >= 1000000){
    tienGiamGia = tongHoaDon * 0.1;
}
let hoaDonSauGiam = tongHoaDon - tienGiamGia;

//4. phí vận chuyển
let phiVanChuyen = 0;
if(hoaDonSauGiam >= 1500000){
    phiVanChuyen = 0;
}else{
    phiVanChuyen = 30000;
}
let tongThanhtoan = hoaDonSauGiam + phiVanChuyen;

//5. in kết quả
console.log("Tiền bàn phím: ",giaBanPhim,"VNĐ");
console.log("Tiền chuột: ",giaChuot,"VNĐ");
console.log("Tiền tai nghe: ",giaTaiNghe,"VNĐ");
console.log("Tổng tiền hàng: ", tongHoaDon, "VNĐ");
console.log("Tiền giảm giá: ", tienGiamGia, "VNĐ");
console.log("Phí vận chuyển: ", phiVanChuyen, "VNĐ");
console.log("Số tiền cuối cùng cần thanh toán: ",tongThanhtoan, "VNĐ");


//Bài 3. xếp loại học lực
console.log("=====Bài 3: Chương trình xếp loại học lực=====");
let tongDiemLop = 0;
let soSinhVienDat = 0;
let soSinhVienKhongDat = 0;
let soSinhVienHopLe = 0;

for(let i = 1; i <= 5; i++){
    let dTB = Number(prompt("Nhập điểm trung bình sinh viên thứ " + i + ":"));
    if(dTB < 0 || dTB > 10 || isNaN(dTB)){
        console.log("Sinh viên " + i + ": Điểm không hợp lệ (" + dTB +")!");    
    }else{
        let xepLoai = "";
        if(dTB >= 9){
            xepLoai = "Xuất sắc"
        }else if(dTB >= 8){
            xepLoai = "Giỏi";
        }else if(dTB >= 7){
            xepLoai = "Khá";
        }else if(dTB >= 5){
            xepLoai = "Trung bình";
        }else{
            xepLoai = "Yếu";
        }

        console.log("Sinh viên " + i + " - Điểm TB: " + dTB + " - Xếp loại: " + xepLoai);

        tongDiemLop += dTB;
        soSinhVienHopLe++;

        if(dTB >= 5){
            soSinhVienDat++;
        }else{
            soSinhVienKhongDat++;
        }
    }
}

let diemTBLop = 0;
if(soSinhVienHopLe > 0){
    diemTBLop = tongDiemLop / soSinhVienHopLe;
}
console.log("===  THỐNG KÊ KẾT QUẢ CẢ LỚP ===");
console.log("Điểm trung bình của cả lớp: ", diemTBLop);
console.log("Số sinh viên đạt (5 điểm trở lên): ", soSinhVienDat);
console.log("Số sinh viên không đạt (dưới 5): ",soSinhVienKhongDat);