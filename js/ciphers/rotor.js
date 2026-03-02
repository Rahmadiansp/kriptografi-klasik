class RotorCipher extends BaseCipher {
    constructor() {
        super('Rotor Cipher');
    }
    
    encrypt(text, rotors, startPos) {
        const clean = Helpers.cleanText(text);
        let result = '';
        
        for (let i = 0; i < clean.length; i++) {
            let currentRotor = rotors[(startPos + i) % 3];
            let index = Helpers.alphabet.indexOf(clean[i]);
            result += currentRotor[index];
        }
        
        return result;
    }
    
    decrypt(text, rotors, startPos) {
        const clean = Helpers.cleanText(text);
        let result = '';
        
        for (let i = 0; i < clean.length; i++) {
            let currentRotor = rotors[(startPos + i) % 3];
            let index = currentRotor.indexOf(clean[i]);
            result += Helpers.alphabet[index];
        }
        
        return result;
    }
    
    renderUI(containerId) {
        const container = document.getElementById(containerId);
        container.innerHTML = `
            <div class="cipher-panel">
                <h2>${this.name}</h2>
                
                <div class="input-group">
                    <label for="rotor-text">Plaintext / Ciphertext:</label>
                    <textarea id="rotor-text" placeholder="Masukkan teks...">BACADE</textarea>
                </div>
                
                <div class="rotor-input">
                    <label for="rotor-k0">Rotor K0 (5 huruf):</label>
                    <input type="text" id="rotor-k0" value="CDEAB" maxlength="5">
                </div>
                
                <div class="rotor-input">
                    <label for="rotor-k1">Rotor K1 (5 huruf):</label>
                    <input type="text" id="rotor-k1" value="BEACD" maxlength="5">
                </div>
                
                <div class="rotor-input">
                    <label for="rotor-k2">Rotor K2 (5 huruf):</label>
                    <input type="text" id="rotor-k2" value="EADBC" maxlength="5">
                </div>
                
                <div class="input-group">
                    <label for="rotor-pos">Posisi Awal Rotor:</label>
                    <input type="number" id="rotor-pos" value="0" min="0" max="2">
                </div>
                
                <div class="button-group">
                    <button class="btn btn-primary" onclick="window.app.rotorEncrypt()">Enkripsi</button>
                    <button class="btn" onclick="window.app.rotorDecrypt()">Dekripsi</button>
                </div>
                
                <div class="result-box">
                    <h3>Hasil:</h3>
                    <div class="output" id="rotor-output">-</div>
                </div>
            </div>
        `;
    }
}