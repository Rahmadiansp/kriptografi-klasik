class VigenereCipher extends BaseCipher {
    constructor() {
        super('Vigenere Cipher');
    }
    
    encrypt(text, key) {
        const cleanText = Helpers.cleanText(text);
        const cleanKey = Helpers.cleanText(key);
        let result = '';
        
        for (let i = 0; i < cleanText.length; i++) {
            let p = Helpers.alphabet.indexOf(cleanText[i]);
            let k = Helpers.alphabet.indexOf(cleanKey[i % cleanKey.length]);
            let c = (p + k) % 26;
            result += Helpers.alphabet[c];
        }
        
        return result;
    }
    
    decrypt(text, key) {
        const cleanText = Helpers.cleanText(text);
        const cleanKey = Helpers.cleanText(key);
        let result = '';
        
        for (let i = 0; i < cleanText.length; i++) {
            let c = Helpers.alphabet.indexOf(cleanText[i]);
            let k = Helpers.alphabet.indexOf(cleanKey[i % cleanKey.length]);
            let p = Helpers.mod(c - k, 26);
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
                    <label for="vigenere-text">Plaintext / Ciphertext:</label>
                    <textarea id="vigenere-text" placeholder="Masukkan teks...">THIS PLAINTEXT</textarea>
                </div>
                
                <div class="input-group">
                    <label for="vigenere-key">Key:</label>
                    <input type="text" id="vigenere-key" value="sony" placeholder="Masukkan kunci...">
                </div>
                
                <div class="button-group">
                    <button class="btn btn-primary" onclick="window.app.vigenereEncrypt()">Enkripsi</button>
                    <button class="btn" onclick="window.app.vigenereDecrypt()">Dekripsi</button>
                </div>
                
                <div class="result-box">
                    <h3>Hasil:</h3>
                    <div class="output" id="vigenere-output">-</div>
                </div>
            </div>
        `;
    }
}