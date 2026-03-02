class AffineCipher extends BaseCipher {
    constructor() {
        super('Affine Cipher');
    }
    
    encrypt(text, a, b) {
        const clean = Helpers.cleanText(text);
        let result = '';
        
        for (let char of clean) {
            let p = Helpers.alphabet.indexOf(char);
            let c = (a * p + b) % 26;
            result += Helpers.alphabet[c];
        }
        
        return result;
    }
    
    decrypt(text, a, b) {
        const clean = Helpers.cleanText(text);
        let result = '';
        
        let aInv = Helpers.modInverse(a, 26);
        
        for (let char of clean) {
            let c = Helpers.alphabet.indexOf(char);
            let p = Helpers.mod(aInv * (c - b), 26);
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
                    <label for="affine-text">Plaintext / Ciphertext:</label>
                    <textarea id="affine-text" placeholder="Masukkan teks...">kripto</textarea>
                </div>
                
                <div class="input-group">
                    <label for="affine-a">Nilai a (harus relatif prima dengan 26):</label>
                    <input type="number" id="affine-a" value="7" min="1" max="25">
                    <div class="helper-text">a harus relatif prima dengan 26</div>
                </div>
                
                <div class="input-group">
                    <label for="affine-b">Nilai b:</label>
                    <input type="number" id="affine-b" value="10" min="0" max="25">
                </div>
                
                <div class="button-group">
                    <button class="btn btn-primary" onclick="window.app.affineEncrypt()">Enkripsi</button>
                    <button class="btn" onclick="window.app.affineDecrypt()">Dekripsi</button>
                </div>
                
                <div class="result-box">
                    <h3>Hasil:</h3>
                    <div class="output" id="affine-output">-</div>
                </div>
            </div>
        `;
    }
}