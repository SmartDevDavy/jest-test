const sum = require('./test');
test('adds 1 + 2 to equal 3', () => {
    expect(sum(1, 2)).toBe(3);
});

export default {
    presets: [["@babel/preset-env", {targets: {node:"current"}}]],
};
import capitalize from test.js;