const bcrypt = require('bcrypt');

const comparePassword = async (Password, hashedPassword) => {
    return bcrypt.compare(Password, hashedPassword);
}; 


module.exports = comparePassword;