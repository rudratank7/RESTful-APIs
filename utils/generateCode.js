const generateCode = (codelength = 6) => {
    const number = String(Math.random()).split('.')[1].split("");
    const length = number.length;
    let code = "";

    if(!codelength){
        codelength = 4;
    }

    for (let i = 0; i < codelength; i++) {
        code = code + number[length - (i+1)];
    }
    return code;
}

module.exports = generateCode;