document.addEventListener("DOMContentLoaded", () => {
  const phepTinhEl = document.getElementById("phepTinh");
  const ketQuaEl = document.getElementById("ketQua");
  const banPhim = document.getElementById("banPhim");

  let bieuThuc = "";

  function dinhDangHienThi(expr) {
    return expr.replace(/\*/g, "×").replace(/\//g, "÷").replace(/-/g, "−");
  }

  function tinhToanAnToan(expr) {
    if (!expr) return "0";
    if (!/^[0-9+\-*/().%\s]+$/.test(expr)) {
      return "Lỗi";
    }
    try {
      const chuanHoa = expr.replace(/%/g, "/100");
      const val = Function(`"use strict"; return (${chuanHoa});`)();
      if (typeof val !== "number" || !Number.isFinite(val)) {
        return "Lỗi";
      }
      return String(Math.round(val * 1e10) / 1e10);
    } catch {
      return "Lỗi";
    }
  }

  banPhim.addEventListener("click", (e) => {
    const btn = e.target.closest("button");
    if (!btn) return;

    const action = btn.dataset.action;
    const val = btn.dataset.val;

    if (action === "clear") {
      bieuThuc = "";
      phepTinhEl.textContent = "";
      ketQuaEl.textContent = "0";
      return;
    }

    if (action === "calc") {
      const kq = tinhToanAnToan(bieuThuc);
      phepTinhEl.textContent = dinhDangHienThi(bieuThuc);
      ketQuaEl.textContent = kq;
      if (kq !== "Lỗi") {
        bieuThuc = kq;
      }
      return;
    }

    if (val) {
      bieuThuc += val;
      phepTinhEl.textContent = dinhDangHienThi(bieuThuc);
    }
  });
});
