var danhSachNhanVien = [];

// THÊM NHÂN VIÊN
document.getElementById("btnThemNV").onclick = function () {
    var nv = layThongTinNhanVien();
    if (nv) {
        danhSachNhanVien.push(nv);
        renderTable(danhSachNhanVien);
        resetForm();
    }
};

// LẤY THÔNG TIN + VALIDATE
function layThongTinNhanVien(isUpdate = false) {
    var taiKhoan = document.getElementById("tknv").value.trim();
    var hoTen = document.getElementById("name").value.trim();
    var email = document.getElementById("email").value.trim();
    var matKhau = document.getElementById("password").value.trim();
    var ngayLam = document.getElementById("datepicker").value.trim();
    var luongCB = Number(document.getElementById("luongCB").value.trim());
    var chucVu = document.getElementById("chucvu").value.trim();
    var gioLam = Number(document.getElementById("gioLam").value.trim());

    var valid = true;

    if (!isUpdate && danhSachNhanVien.some(nv => nv.taiKhoan === taiKhoan)) {
        alert(" Tài khoản đã tồn tại!");
        valid = false;
    }

    if (!/^[a-zA-Z0-9]{4,6}$/.test(taiKhoan)) {
        alert(" Tài khoản phải 4-6 ký tự gồm chữ/số");
        valid = false;
    }

    if (!/^[a-zA-ZÀ-ỹ\s]+$/.test(hoTen)) {
        alert(" Họ tên chỉ gồm chữ");
        valid = false;
    }

    if (!/^\S+@\S+\.\S+$/.test(email)) {
        alert(" Email không hợp lệ");
        valid = false;
    }

    if (!/^(?=.*[0-9])(?=.*[A-Z])(?=.*[\W_]).{6,10}$/.test(matKhau)) {
        alert(" Mật khẩu phải 6-10 ký tự gồm chữ hoa, số, ký tự đặc biệt");
        valid = false;
    }

    if (!/^\d{2}\/\d{2}\/\d{4}$/.test(ngayLam)) {
        alert(" Ngày làm phải định dạng mm/dd/yyyy");
        valid = false;
    }

    if (isNaN(luongCB) || luongCB < 1000000 || luongCB > 20000000) {
        alert(" Lương cơ bản 1tr ~ 20tr");
        valid = false;
    }

    if (!["Sếp", "Trưởng phòng", "Nhân viên"].includes(chucVu)) {
        alert(" Chức vụ không hợp lệ");
        valid = false;
    }

    if (isNaN(gioLam) || gioLam < 80 || gioLam > 200) {
        alert(" Giờ làm 80 ~ 200");
        valid = false;
    }

    if (!valid) return null;

    var tongLuong = chucVu === "Sếp" ? luongCB * 3 :
                    chucVu === "Trưởng phòng" ? luongCB * 2 :
                    luongCB;

    var xepLoai = gioLam >= 192 ? "Xuất sắc" :
                  gioLam >= 176 ? "Giỏi" :
                  gioLam >= 160 ? "Khá" : "Trung bình";

    return { taiKhoan, hoTen, email, matKhau, ngayLam, luongCB, chucVu, gioLam, tongLuong, xepLoai };
}

// HIỂN THỊ DANH SÁCH
function renderTable(ds) {
    var content = "";
    ds.forEach((nv) => {
        content += `
        <tr>
            <td>${nv.taiKhoan}</td>
            <td>${nv.hoTen}</td>
            <td>${nv.email}</td>
            <td>${nv.ngayLam}</td>
            <td>${nv.chucVu}</td>
            <td>${nv.tongLuong.toLocaleString()}</td>
            <td>${nv.xepLoai}</td>
            <td>
                <button class="btn btn-warning" onclick="chinhSua('${nv.taiKhoan}')">Sửa</button>
                <button class="btn btn-danger" onclick="xoaNhanVien('${nv.taiKhoan}')">Xoá</button>
            </td>
        </tr>`;
    });
    document.getElementById("tableDanhSach").innerHTML = content;
}

// RESET FORM
function resetForm() {
    document.getElementById("tknv").value = "";
    document.getElementById("name").value = "";
    document.getElementById("email").value = "";
    document.getElementById("password").value = "";
    document.getElementById("datepicker").value = "";
    document.getElementById("luongCB").value = "";
    document.getElementById("chucvu").value = "";
    document.getElementById("gioLam").value = "";
    document.getElementById("tknv").disabled = false;
    document.getElementById("btnCapNhat").style.display = "none";
    document.getElementById("btnThemNV").style.display = "inline-block";
}

// XOÁ NHÂN VIÊN
function xoaNhanVien(taiKhoan) {
    danhSachNhanVien = danhSachNhanVien.filter(nv => nv.taiKhoan !== taiKhoan);
    renderTable(danhSachNhanVien);
    resetForm();
}

// CHỈNH SỬA
function chinhSua(taiKhoan) {
    var nv = danhSachNhanVien.find(nv => nv.taiKhoan === taiKhoan);
    if (!nv) return;

    // Điền dữ liệu vào form
    document.getElementById("tknv").value = nv.taiKhoan;
    document.getElementById("name").value = nv.hoTen;
    document.getElementById("email").value = nv.email;
    document.getElementById("password").value = nv.matKhau;
    document.getElementById("datepicker").value = nv.ngayLam;
    document.getElementById("luongCB").value = nv.luongCB;
    document.getElementById("chucvu").value = nv.chucVu;
    document.getElementById("gioLam").value = nv.gioLam;

    // Disable tài khoản khi cập nhật
    document.getElementById("tknv").disabled = true;

    // Hiển thị nút cập nhật, ẩn nút thêm
    document.getElementById("btnCapNhat").style.display = "inline-block";
    document.getElementById("btnThemNV").style.display = "none";

    //Hiển thị modal bằng jQuery Bootstrap
    $('#myModal').modal('show');
}


// CẬP NHẬT NHÂN VIÊN
document.getElementById("btnCapNhat").onclick = function () {
    var nv = layThongTinNhanVien(true);
    if (nv) {
        var index = danhSachNhanVien.findIndex(n => n.taiKhoan === nv.taiKhoan);
        if (index !== -1) {
            danhSachNhanVien[index] = nv;
            renderTable(danhSachNhanVien);
            resetForm();
        }
    }
};

// TÌM KIẾM THEO XẾP LOẠI
document.getElementById("searchName").oninput = function () {
    var keyword = this.value.toLowerCase();
    var ketQua = danhSachNhanVien.filter(nv => nv.xepLoai.toLowerCase().includes(keyword));
    renderTable(ketQua);
};
