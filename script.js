// ================= COPY NUMBER =================

const toast = document.getElementById("toast");

function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => toast.classList.remove("show"), 1800);
}

// نسخ احتياطي للمتصفحات اللي مش بتدعم clipboard API
function fallbackCopy(text) {
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    area.setSelectionRange(0, text.length);
    let ok = false;
    try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
    document.body.removeChild(area);
    return ok;
}

document.querySelectorAll(".copy-btn[data-copy]").forEach((btn) => {
    btn.addEventListener("click", async () => {
        const number = btn.getAttribute("data-copy");
        if (!number) return;

        let ok = false;
        if (navigator.clipboard && window.isSecureContext) {
            try {
                await navigator.clipboard.writeText(number);
                ok = true;
            } catch (e) {
                ok = false;
            }
        }
        if (!ok) ok = fallbackCopy(number);

        if (ok) {
            const icon = btn.querySelector("i");
            const label = btn.querySelector("span");
            const oldIcon = icon.className;
            const oldLabel = label.textContent;

            btn.classList.add("copied");
            icon.className = "fa-solid fa-check";
            label.textContent = "تم النسخ";
            showToast("تم نسخ الرقم");

            setTimeout(() => {
                btn.classList.remove("copied");
                icon.className = oldIcon;
                label.textContent = oldLabel;
            }, 1600);
        } else {
            showToast("الرقم: " + number);
        }
    });
});
