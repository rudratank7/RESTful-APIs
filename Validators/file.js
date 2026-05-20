const validateExtensions = (ext) => {
    return ext === '.jpg' || ext === '.jpeg' || ext === '.png';
}

module.exports = {validateExtensions};