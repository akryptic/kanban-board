const ID_OPTIONS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ1234567890";

export function getRandomId() {
  let rId = "";
  for (let i = 0; i < 5; ++i) {
    rId += ID_OPTIONS[Math.floor(Math.random() * ID_OPTIONS.length)];
  }

  return "TSK-" + rId + Date.now().toString(36).toUpperCase();
}
