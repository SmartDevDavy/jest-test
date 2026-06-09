/*function sum(a,b) {
    return a + b;
}

module.exports = sum;
*/

function capitalize(caps){
    return caps.charAt(0).toUpperCase() + caps.slice(1);
};

function reverseName(rev) {
    return rev.split('').reverse().join('');
};

const calculator = {
    add : function(a,b) {
        return a + b;
    },

    subtract: function(a,b) {
        return a - b;
    },

    devide: function(a,b) {
        return a / b;
    },

    multiply: function(a,b) {
        return a * b;
    }
};
//Create a Cipher that Encrypts a message!!
function ceacarCipher(unshifted, shiftFactor) {
    
}
