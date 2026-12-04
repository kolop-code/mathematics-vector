const toggle = document.querySelector("#dark-theme-button");
const systemDark = window.matchMedia("(prefers-color-scheme: dark)");

const next = isDark() ? "dark-theme" : "light-theme";
document.body.classList.remove("dark-theme", "light-theme");
document.body.classList.add(next);

function isDark() {
    if (document.body.classList.contains("dark-theme") || localStorage.getItem("theme") === "dark-theme") return true;
    if (document.body.classList.contains("light-theme") || localStorage.getItem("theme") === "light-theme") return false;
    return systemDark.matches;
}

function render() {
    toggle.textContent = isDark() ? "Světlý režim" : "Tmavý režim";
}

toggle.addEventListener("click", () => {
    const next = isDark() ? "light-theme" : "dark-theme";
    document.body.classList.remove("dark-theme", "light-theme");
    document.body.classList.add(next);

    localStorage.setItem("theme", next)
    render();
});

systemDark.addEventListener("change", render);
render();