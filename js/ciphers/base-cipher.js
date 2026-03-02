class BaseCipher {
    constructor(name) {
        this.name = name;
    }
    
    encrypt(text, ...args) {
        throw new Error('Method encrypt() harus diimplementasikan');
    }
    
    decrypt(text, ...args) {
        throw new Error('Method decrypt() harus diimplementasikan');
    }
    
    renderUI(containerId) {
        throw new Error('Method renderUI() harus diimplementasikan');
    }
}