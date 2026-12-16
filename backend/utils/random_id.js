module.exports = {
    getRandomId: (len = 10) => {
        const str = 'abcdefghijklmnopqrstuvwxyz1234567890_-@';
        let res = '';
        for (let i = 0; i < len; ++i) {
            res += str[Math.floor(Math.random() * str.length)];
        }

        return res + '__';
    },

    getRandomElement: (arr) => {
        return arr[Math.floor(Math.random() * arr.length)]
    }
}