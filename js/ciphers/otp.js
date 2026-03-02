class OTPCipher extends BaseCipher {
    constructor() {
        super('One-Time Pad Cipher');
    }
    
    encrypt(text, key) {
        const clean = Helpers.cleanText(text);
        
        if (clean.length !== key.length) {
            throw new Error('Panjang key harus sama dengan panjang teks');
        }
        
        let result = '';
        for (let i = 0; i < clean.length; i++) {
            let p = Helpers.alphabet.indexOf(clean[i]);
            let c = (p + key[i]) % 26;
            result += Helpers.alphabet[c];
        }
        
        return result;
    }
    
    decrypt(text, key) {
        const clean = Helpers.cleanText(text);
        
        if (clean.length !== key.length) {
            throw new Error('Panjang key harus sama dengan panjang teks');
        }
        
        let result = '';
        for (let i = 0; i < clean.length; i++) {
            let c = Helpers.alphabet.indexOf(clean[i]);
            let p = Helpers.mod(c - key[i], 26);
            result += Helpers.alphabet[p];
        }
        
        return result;
    }
    
    renderUI(containerId) {
        const container = document.getElementById(containerId);
        container.innerHTML = `
            <div class="cipher-panel">
                <h2>${this.name}</h2>
                
                <div class="input-group">
                    <label for="otp-text">Plaintext / Ciphertext:</label>
                    <textarea id="otp-text" placeholder="Masukkan teks...">INITEKSRAHASIA</textarea>
                </div>
                
                <div class="input-group">
                    <label for="otp-key">Key (pisahkan dengan koma):</label>
                    <input type="text" id="otp-key" value="8,15,17,3,11,19,24,8,1,14,14,18,24,23" placeholder="Contoh: 8,15,17,3,...">
                    <div class="helper-text">Jumlah key harus sama dengan panjang teks</div>
                </div>
                
                <div class="button-group">
                    <button class="btn btn-primary" onclick="window.app.otpEncrypt()">Enkripsi</button>
                    <button class="btn" onclick="window.app.otpDecrypt()">Dekripsi</button>
                </div>
                
                <div class="result-box">
                    <h3>Hasil:</h3>
                    <div class="output" id="otp-output">-</div>
                </div>
            </div>
        `;
    }
}