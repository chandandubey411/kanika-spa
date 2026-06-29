// Sample: Alert on booking button click
document.querySelectorAll("button").forEach(btn => {
  btn.addEventListener("click", () => {
    alert("Thank you for choosing Kanika Spa!");
  });
});

let open = document.querySelector("#open");
  let close = document.querySelector("#close");
  let nav = document.querySelector(".nav");

  open.addEventListener('click', () => {
    open.style.display = "none";
    close.style.display = "block";
    nav.classList.add("adjust");
  });

  close.addEventListener('click', () => {
    open.style.display = "block";
    close.style.display = "none";
    nav.classList.remove("adjust");
  });