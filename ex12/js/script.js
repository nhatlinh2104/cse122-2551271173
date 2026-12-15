document.addEventListener("DOMContentLoaded", () => {
  const formLich = document.getElementById("form-lich");
  const inputNgay = document.getElementById("ngay");
  const inputThang = document.getElementById("thang");
  const inputNam = document.getElementById("nam");

  const hienNam = document.getElementById("hien-nam");
  const hienThang = document.getElementById("hien-thang");
  const hienNgay = document.getElementById("hien-ngay");
  const hienThu = document.getElementById("hien-thu");
  const loiChao = document.getElementById("loi-chao");

  function capNhatLoiChao() {
    const gio = new Date().getHours();
    if (gio < 12) {
      loiChao.textContent = "Chào buổi sáng!";
    } else if (gio < 18) {
      loiChao.textContent = "Chào buổi chiều!";
    } else {
      loiChao.textContent = "Chào buổi tối!";
    }
  }

  function inToLich(d, m, y) {
    const dateObj = new Date(y, m - 1, d);
    const thuStr = new Intl.DateTimeFormat("vi-VN", { weekday: "long" }).format(dateObj);
    const thuVietHoa = thuStr.charAt(0).toUpperCase() + thuStr.slice(1);

    hienNam.textContent = y;
    hienThang.textContent = `Tháng ${m}`;
    hienNgay.textContent = d;
    hienThu.textContent = thuVietHoa;
  }

  capNhatLoiChao();

  formLich.addEventListener("submit", (e) => {
    e.preventDefault();
    const d = parseInt(inputNgay.value, 10);
    const m = parseInt(inputThang.value, 10);
    const y = parseInt(inputNam.value, 10);
    if (!isNaN(d) && !isNaN(m) && !isNaN(y)) {
      inToLich(d, m, y);
    }
  });
});
