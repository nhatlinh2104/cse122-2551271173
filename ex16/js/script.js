let danhSachViec = [
  { id: 1, ten: "Đọc chương HTML5 cơ bản", done: true },
  { id: 2, ten: "Làm bài tập CSS Grid", done: false },
  { id: 3, ten: "Quay video OBS nộp bài", done: false }
];

document.addEventListener("DOMContentLoaded", () => {
  const formViec = document.getElementById("formViec");
  const nhapViec = document.getElementById("nhapViec");
  const dsViecEl = document.getElementById("dsViec");
  const chanTrangEl = document.getElementById("chanTrang");

  function capNhatGiaoDien() {
    dsViecEl.innerHTML = danhSachViec
      .map(
        (viec) => `
        <li class="${viec.done ? "done" : ""}" data-id="${viec.id}">
          <div class="trai-viec">
            <span class="o-kiem"></span>
            <span class="ten-viec">${viec.ten}</span>
          </div>
          <button type="button" class="nut-xoa" data-id="${viec.id}">Xoá</button>
        </li>
      `
      )
      .join("");

    const chuaXong = danhSachViec.filter((v) => !v.done).length;
    chanTrangEl.textContent = `Còn ${chuaXong} việc chưa hoàn thành`;
  }

  formViec.addEventListener("submit", (e) => {
    e.preventDefault();
    const tenMoi = nhapViec.value.trim();
    if (!tenMoi) return;

    danhSachViec.push({
      id: Date.now(),
      ten: tenMoi,
      done: false
    });

    nhapViec.value = "";
    capNhatGiaoDien();
  });

  dsViecEl.addEventListener("click", (e) => {
    const btnXoa = e.target.closest(".nut-xoa");
    if (btnXoa) {
      const idXoa = Number(btnXoa.dataset.id);
      danhSachViec = danhSachViec.filter((v) => v.id !== idXoa);
      capNhatGiaoDien();
      return;
    }

    const li = e.target.closest("li");
    if (li) {
      const idToggle = Number(li.dataset.id);
      danhSachViec = danhSachViec.map((v) =>
        v.id === idToggle ? { ...v, done: !v.done } : v
      );
      capNhatGiaoDien();
    }
  });

  capNhatGiaoDien();
});
