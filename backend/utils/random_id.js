const crypto = require("crypto");

module.exports = {
  getRandomId: () => {
    const time = Date.now().toString(36).toUpperCase()
    const rand = crypto.randomInt(0, 1679616).toString(36).padStart(4, "0").toUpperCase()
    return `STU-${time}${rand}`;
  },

  getRandomElement: (arr) => {
    return arr[Math.floor(Math.random() * arr.length)];
  },
};
