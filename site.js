
setInterval(() => {
    const now = new Date();
    const p = document.querySelector("p");
    p.textContent = now.getHours()
}, 1000)
