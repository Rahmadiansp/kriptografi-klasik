class CaesarCipher extends BaseCipher {
    constructor() {
        super('Caesar Cipher');
    }
    
    encrypt(text, shift) {
        const clean = Helpers.cleanText(text);
        let result = '';
        
        for (let char of clean) {
            let index = Helpers.alphabet.indexOf(char);
            let newIndex = (index + shift) % 26;
            result += Helpers.alphabet[newIndex];
        }
        
        return result;
    }
    
    decrypt(text, shift) {
        const clean = Helpers.cleanText(text);
        let result = '';
        
        for (let char of clean) {
            let index = Helpers.alphabet.indexOf(char);
            let newIndex = Helpers.mod(index - shift, 26);
            result += Helpers.alphabet[newIndex];
        }
        
        return result;
    }
    
    renderUI(containerId) {
        const container = document.getElementById(containerId);
        container.innerHTML = `
            <div class="cipher-panel">
                <h2>${this.name}</h2>
                
                <div class="input-group">
                    <label for="caesar-text">Plaintext / Ciphertext:</label>
                    <textarea id="caesar-text" placeholder="Masukkan teks...">HELLO</textarea>
                </div>
                
                <div class="input-group">
                    <label for="caesar-shift">Shift (1-25):</label>
                    <input type="number" id="caesar-shift" min="1" max="25" value="3">
                </div>
                
                <div class="button-group">
                    <button class="btn btn-primary" onclick="window.app.caesarEncrypt()">Enkripsi</button>
                    <button class="btn" onclick="window.app.caesarDecrypt()">Dekripsi</button>
                </div>
                
                <div class="result-box">
                    <h3>Hasil:</h3>
                    <div class="output" id="caesar-output">-</div>
                </div>
            </div>
        `;
    }
}