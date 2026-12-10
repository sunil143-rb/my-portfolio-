const skills = document.querySelectorAll(".card");
const boxes = document.querySelectorAll(".inf");

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("active");
    } else {
      entry.target.classList.remove("active");
    }
  });
});

boxes.forEach((box) => {
  observer.observe(box);
});

const watch = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("active");
    } else {
      entry.target.classList.remove("active");
    }
  });
});

skills.forEach((box) => {
  watch.observe(box);
});