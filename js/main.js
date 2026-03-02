class App {
    constructor() {
        this.ciphers = {
            caesar: new CaesarCipher(),
            vigenere: new VigenereCipher(),
            playfair: new PlayfairCipher(),
            affine: new AffineCipher(),
            hill: new HillCipher(),
            otp: new OTPCipher(),
            rotor: new RotorCipher()
        };
        
        this.currentCipher = 'caesar';
        this.init();
    }
    
    init() {
        // Render default cipher
        this.renderCipher('caesar');
        
        // Add event listeners to menu
        document.querySelectorAll('.cipher-list a').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const cipher = e.target.dataset.cipher;
                this.switchCipher(cipher);
            });
        });
        
        // Make app available globally
        window.app = this;
    }
    
    switchCipher(cipherName) {
        // Update active menu
        document.querySelectorAll('.cipher-list a').forEach(link => {
            link.classList.remove('active');
            if (link.dataset.cipher === cipherName) {
                link.classList.add('active');
            }
        });
        
        // Render selected cipher
        this.renderCipher(cipherName);
        this.currentCipher = cipherName;
    }
    
    renderCipher(cipherName) {
        this.ciphers[cipherName].renderUI('cipher-container');
    }
    
    // Caesar methods
    caesarEncrypt() {
        const text = document.getElementById('caesar-text').value;
        const shift = parseInt(document.getElementById('caesar-shift').value);
        const result = this.ciphers.caesar.encrypt(text, shift);
        document.getElementById('caesar-output').textContent = result;
    }
    
    caesarDecrypt() {
        const text = document.getElementById('caesar-text').value;
        const shift = parseInt(document.getElementById('caesar-shift').value);
        const result = this.ciphers.caesar.decrypt(text, shift);
        document.getElementById('caesar-output').textContent = result;
    }
    
    // Vigenere methods
    vigenereEncrypt() {
        const text = document.getElementById('vigenere-text').value;
        const key = document.getElementById('vigenere-key').value;
        const result = this.ciphers.vigenere.encrypt(text, key);
        document.getElementById('vigenere-output').textContent = result;
    }
    
    vigenereDecrypt() {
        const text = document.getElementById('vigenere-text').value;
        const key = document.getElementById('vigenere-key').value;
        const result = this.ciphers.vigenere.decrypt(text, key);
        document.getElementById('vigenere-output').textContent = result;
    }
    
    // Playfair methods
    playfairEncrypt() {
        const text = document.getElementById('playfair-text').value;
        const key = document.getElementById('playfair-key').value;
        const result = this.ciphers.playfair.encrypt(text, key);
        document.getElementById('playfair-output').textContent = result;
    }
    
    playfairDecrypt() {
        const text = document.getElementById('playfair-text').value;
        const key = document.getElementById('playfair-key').value;
        const result = this.ciphers.playfair.decrypt(text, key);
        document.getElementById('playfair-output').textContent = result;
    }
    
    // Affine methods
    affineEncrypt() {
        const text = document.getElementById('affine-text').value;
        const a = parseInt(document.getElementById('affine-a').value);
        const b = parseInt(document.getElementById('affine-b').value);
        const result = this.ciphers.affine.encrypt(text, a, b);
        document.getElementById('affine-output').textContent = result;
    }
    
    affineDecrypt() {
        const text = document.getElementById('affine-text').value;
        const a = parseInt(document.getElementById('affine-a').value);
        const b = parseInt(document.getElementById('affine-b').value);
        const result = this.ciphers.affine.decrypt(text, a, b);
        document.getElementById('affine-output').textContent = result;
    }
    
    // Hill methods
    hillEncrypt() {
        const text = document.getElementById('hill-text').value;
        const K = [
            [parseInt(document.getElementById('hill-k11').value),
             parseInt(document.getElementById('hill-k12').value),
             parseInt(document.getElementById('hill-k13').value)],
            [parseInt(document.getElementById('hill-k21').value),
             parseInt(document.getElementById('hill-k22').value),
             parseInt(document.getElementById('hill-k23').value)],
            [parseInt(document.getElementById('hill-k31').value),
             parseInt(document.getElementById('hill-k32').value),
             parseInt(document.getElementById('hill-k33').value)]
        ];
        const result = this.ciphers.hill.encrypt(text, K);
        document.getElementById('hill-output').textContent = result;
    }
    
    hillDecrypt() {
        const text = document.getElementById('hill-text').value;
        const K = [
            [parseInt(document.getElementById('hill-k11').value),
             parseInt(document.getElementById('hill-k12').value),
             parseInt(document.getElementById('hill-k13').value)],
            [parseInt(document.getElementById('hill-k21').value),
             parseInt(document.getElementById('hill-k22').value),
             parseInt(document.getElementById('hill-k23').value)],
            [parseInt(document.getElementById('hill-k31').value),
             parseInt(document.getElementById('hill-k32').value),
             parseInt(document.getElementById('hill-k33').value)]
        ];
        const result = this.ciphers.hill.decrypt(text, K);
        document.getElementById('hill-output').textContent = result;
    }
    
    // OTP methods
    otpEncrypt() {
        const text = document.getElementById('otp-text').value;
        const keyStr = document.getElementById('otp-key').value;
        const key = keyStr.split(',').map(Number);
        
        try {
            const result = this.ciphers.otp.encrypt(text, key);
            document.getElementById('otp-output').textContent = result;
        } catch (error) {
            alert(error.message);
        }
    }
    
    otpDecrypt() {
        const text = document.getElementById('otp-text').value;
        const keyStr = document.getElementById('otp-key').value;
        const key = keyStr.split(',').map(Number);
        
        try {
            const result = this.ciphers.otp.decrypt(text, key);
            document.getElementById('otp-output').textContent = result;
        } catch (error) {
            alert(error.message);
        }
    }
    
    // Rotor methods
    rotorEncrypt() {
        const text = document.getElementById('rotor-text').value;
        const k0 = document.getElementById('rotor-k0').value.toUpperCase();
        const k1 = document.getElementById('rotor-k1').value.toUpperCase();
        const k2 = document.getElementById('rotor-k2').value.toUpperCase();
        const pos = parseInt(document.getElementById('rotor-pos').value);
        
        const rotors = [k0, k1, k2];
        const result = this.ciphers.rotor.encrypt(text, rotors, pos);
        document.getElementById('rotor-output').textContent = result;
    }
    
    rotorDecrypt() {
        const text = document.getElementById('rotor-text').value;
        const k0 = document.getElementById('rotor-k0').value.toUpperCase();
        const k1 = document.getElementById('rotor-k1').value.toUpperCase();
        const k2 = document.getElementById('rotor-k2').value.toUpperCase();
        const pos = parseInt(document.getElementById('rotor-pos').value);
        
        const rotors = [k0, k1, k2];
        const result = this.ciphers.rotor.decrypt(text, rotors, pos);
        document.getElementById('rotor-output').textContent = result;
    }
}

// Initialize app when page loads
document.addEventListener('DOMContentLoaded', () => {
    new App();
});