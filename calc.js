const display = document.getElementById("display");
const buttons = document.querySelectorAll(".btn");

for (const btn of buttons) {
  btn.addEventListener("click", function () {
    const action = btn.dataset.action;
    const value = btn.dataset.value;

    if (action === "clear") {
      display.value = "0";
    } else if (action === "back") {
      if (display.value.length > 1) {
        display.value = display.value.slice(0, -1);
      } else {
        display.value = "0";
      }
    } else if (action === "equals") {
      try {
        display.value = String(eval(display.value));
      } catch {
        display.value = "Error";
      }
    } else {
      if (display.value === "0") {
        display.value = value;
      } else {
        display.value = display.value + value;
      }
    }
  });
}