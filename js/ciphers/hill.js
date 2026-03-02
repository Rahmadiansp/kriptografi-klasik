class HillCipher extends BaseCipher {
    constructor() {
        super('Hill Cipher (3x3)');
    }
    
    matrixMultiply(matrix, vector) {
        let result = [];
        for (let i = 0; i < 3; i++) {
            let sum = 0;
            for (let j = 0; j < 3; j++) {
                sum += matrix[i][j] * vector[j];
            }
            result.push(Helpers.mod(sum, 26));
        }
        return result;
    }
    
    matrixInverse(matrix) {
        // Calculate determinant
        let det = matrix[0][0] * (matrix[1][1] * matrix[2][2] - matrix[1][2] * matrix[2][1]) -
                 matrix[0][1] * (matrix[1][0] * matrix[2][2] - matrix[1][2] * matrix[2][0]) +
                 matrix[0][2] * (matrix[1][0] * matrix[2][1] - matrix[1][1] * matrix[2][0]);
        
        det = Helpers.mod(det, 26);
        let detInv = Helpers.modInverse(det, 26);
        
        // Calculate adjugate matrix
        let adj = [[],[],[]];
        
        adj[0][0] = Helpers.mod(matrix[1][1] * matrix[2][2] - matrix[1][2] * matrix[2][1], 26);
        adj[0][1] = Helpers.mod(-(matrix[1][0] * matrix[2][2] - matrix[1][2] * matrix[2][0]), 26);
        adj[0][2] = Helpers.mod(matrix[1][0] * matrix[2][1] - matrix[1][1] * matrix[2][0], 26);
        adj[1][0] = Helpers.mod(-(matrix[0][1] * matrix[2][2] - matrix[0][2] * matrix[2][1]), 26);
        adj[1][1] = Helpers.mod(matrix[0][0] * matrix[2][2] - matrix[0][2] * matrix[2][0], 26);
        adj[1][2] = Helpers.mod(-(matrix[0][0] * matrix[2][1] - matrix[0][1] * matrix[2][0]), 26);
        adj[2][0] = Helpers.mod(matrix[0][1] * matrix[1][2] - matrix[0][2] * matrix[1][1], 26);
        adj[2][1] = Helpers.mod(-(matrix[0][0] * matrix[1][2] - matrix[0][2] * matrix[1][0]), 26);
        adj[2][2] = Helpers.mod(matrix[0][0] * matrix[1][1] - matrix[0][1] * matrix[1][0], 26);
        
        // Transpose and multiply by detInv
        let inv = [];
        for (let i = 0; i < 3; i++) {
            inv.push([]);
            for (let j = 0; j < 3; j++) {
                inv[i][j] = Helpers.mod(adj[j][i] * detInv, 26);
            }
        }
        
        return inv;
    }
    
    encrypt(text, K) {
        const clean = Helpers.cleanText(text);
        let result = '';
        
        for (let i = 0; i < clean.length; i += 3) {
            let vector = [];
            for (let j = 0; j < 3; j++) {
                if (i + j < clean.length) {
                    vector.push(Helpers.alphabet.indexOf(clean[i + j]));
                } else {
                    vector.push(0);
                }
            }
            
            let encrypted = this.matrixMultiply(K, vector);
            for (let val of encrypted) {
                result += Helpers.alphabet[val];
            }
        }
        
        return result;
    }
    
    decrypt(text, K) {
        const clean = Helpers.cleanText(text);
        let KInv = this.matrixInverse(K);
        let result = '';
        
        for (let i = 0; i < clean.length; i += 3) {
            let vector = [];
            for (let j = 0; j < 3; j++) {
                if (i + j < clean.length) {
                    vector.push(Helpers.alphabet.indexOf(clean[i + j]));
                } else {
                    vector.push(0);
                }
            }
            
            let decrypted = this.matrixMultiply(KInv, vector);
            for (let val of decrypted) {
                result += Helpers.alphabet[val];
            }
        }
        
        return result;
    }
    
    renderUI(containerId) {
        const container = document.getElementById(containerId);
        container.innerHTML = `
            <div class="cipher-panel">
                <h2>${this.name}</h2>
                
                <div class="input-group">
                    <label for="hill-text">Plaintext / Ciphertext:</label>
                    <textarea id="hill-text" placeholder="Masukkan teks...">paymoremoney</textarea>
                </div>
                
                <div class="input-group">
                    <label>Key Matrix (3x3):</label>
                    <div class="key-matrix">
                        <input type="number" id="hill-k11" value="17" min="0" max="25">
                        <input type="number" id="hill-k12" value="17" min="0" max="25">
                        <input type="number" id="hill-k13" value="5" min="0" max="25">
                        <input type="number" id="hill-k21" value="21" min="0" max="25">
                        <input type="number" id="hill-k22" value="18" min="0" max="25">
                        <input type="number" id="hill-k23" value="21" min="0" max="25">
                        <input type="number" id="hill-k31" value="2" min="0" max="25">
                        <input type="number" id="hill-k32" value="2" min="0" max="25">
                        <input type="number" id="hill-k33" value="19" min="0" max="25">
                    </div>
                </div>
                
                <div class="button-group">
                    <button class="btn btn-primary" onclick="window.app.hillEncrypt()">Enkripsi</button>
                    <button class="btn" onclick="window.app.hillDecrypt()">Dekripsi</button>
                </div>
                
                <div class="result-box">
                    <h3>Hasil:</h3>
                    <div class="output" id="hill-output">-</div>
                </div>
            </div>
        `;
    }
}