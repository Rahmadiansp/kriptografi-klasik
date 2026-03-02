class PlayfairCipher extends BaseCipher {
    constructor() {
        super('Playfair Cipher');
    }
    
    createMatrix(key) {
        let matrix = [];
        let used = new Set();
        key = key.toUpperCase().replace(/J/g, 'I');
        
        // Add key letters
        for (let char of key) {
            if (char >= 'A' && char <= 'Z' && !used.has(char)) {
                used.add(char);
                matrix.push(char);
            }
        }
        
        // Add remaining letters
        for (let i = 0; i < 26; i++) {
            let char = Helpers.alphabet[i];
            if (char === 'J') continue;
            if (!used.has(char)) {
                matrix.push(char);
            }
        }
        
        // Reshape to 5x5
        let result = [];
        for (let i = 0; i < 5; i++) {
            result.push(matrix.slice(i * 5, (i + 1) * 5));
        }
        return result;
    }
    
    findPosition(matrix, char) {
        for (let i = 0; i < 5; i++) {
            for (let j = 0; j < 5; j++) {
                if (matrix[i][j] === char) return [i, j];
            }
        }
        return null;
    }
    
    prepareText(text) {
        text = text.toUpperCase().replace(/[^A-Z]/g, '').replace(/J/g, 'I');
        let prepared = '';
        
        for (let i = 0; i < text.length; i++) {
            prepared += text[i];
            if (i < text.length - 1 && text[i] === text[i + 1]) {
                prepared += 'X';
            }
        }
        
        if (prepared.length % 2 !== 0) prepared += 'X';
        return prepared;
    }
    
    encrypt(text, key) {
        const prepared = this.prepareText(text);
        const matrix = this.createMatrix(key);
        let result = '';
        
        for (let i = 0; i < prepared.length; i += 2) {
            let [r1, c1] = this.findPosition(matrix, prepared[i]);
            let [r2, c2] = this.findPosition(matrix, prepared[i + 1]);
            
            if (r1 === r2) {
                result += matrix[r1][(c1 + 1) % 5];
                result += matrix[r2][(c2 + 1) % 5];
            } else if (c1 === c2) {
                result += matrix[(r1 + 1) % 5][c1];
                result += matrix[(r2 + 1) % 5][c2];
            } else {
                result += matrix[r1][c2];
                result += matrix[r2][c1];
            }
        }
        
        return result;
    }
    
    decrypt(text, key) {
        const clean = Helpers.cleanText(text);
        const matrix = this.createMatrix(key);
        let result = '';
        
        for (let i = 0; i < clean.length; i += 2) {
            let [r1, c1] = this.findPosition(matrix, clean[i]);
            let [r2, c2] = this.findPosition(matrix, clean[i + 1]);
            
            if (r1 === r2) {
                result += matrix[r1][(c1 + 4) % 5];
                result += matrix[r2][(c2 + 4) % 5];
            } else if (c1 === c2) {
                result += matrix[(r1 + 4) % 5][c1];
                result += matrix[(r2 + 4) % 5][c2];
            } else {
                result += matrix[r1][c2];
                result += matrix[r2][c1];
            }
        }
        
        // Remove padding X's
        result = result.replace(/X/g, '');
        return result;
    }
    
    renderUI(containerId) {
        const container = document.getElementById(containerId);
        container.innerHTML = `
            <div class="cipher-panel">
                <h2>${this.name}</h2>
                
                <div class="input-group">
                    <label for="playfair-text">Plaintext / Ciphertext:</label>
                    <textarea id="playfair-text" placeholder="Masukkan teks...">AUSTRALIA</textarea>
                </div>
                
                <div class="input-group">
                    <label for="playfair-key">Key:</label>
                    <input type="text" id="playfair-key" value="GADJAH" placeholder="Masukkan kunci...">
                </div>
                
                <div class="button-group">
                    <button class="btn btn-primary" onclick="window.app.playfairEncrypt()">Enkripsi</button>
                    <button class="btn" onclick="window.app.playfairDecrypt()">Dekripsi</button>
                </div>
                
                <div class="result-box">
                    <h3>Hasil:</h3>
                    <div class="output" id="playfair-output">-</div>
                </div>
            </div>
        `;
    }
}