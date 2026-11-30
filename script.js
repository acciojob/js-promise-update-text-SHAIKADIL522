//your JS code here. If required.
function getMessage() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("Hello, world!");
    }, 1000);
  });
}

const out = document.getElementById("output");

getMessage().then((message) => {
  out.textContent = message;
});