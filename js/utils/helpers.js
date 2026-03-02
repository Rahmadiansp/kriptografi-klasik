const Helpers = {
    alphabet: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
    
    cleanText: function(text) {
        return text.toUpperCase().replace(/[^A-Z]/g, '');
    },
    
    mod: function(n, m) {
        return ((n % m) + m) % m;
    },
    
    modInverse: function(a, m) {
        a = this.mod(a, m);
        for (let x = 1; x < m; x++) {
            if ((a * x) % m === 1) return x;
        }
        return 1;
    },
    
    textToNumbers: function(text) {
        return text.split('').map(char => this.alphabet.indexOf(char));
    },
    
    numbersToText: function(numbers) {
        return numbers.map(n => this.alphabet[n]).join('');
    }
};