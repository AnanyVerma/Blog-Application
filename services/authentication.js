const JWT = require('jsonwebtoken');

const secret = 'Superman@123';


//this particular function  takes  user object an d generates its token 
function createTokenForUser(user){
    const payload = {
        _id: user._id,
        email: user.email,
        profileImageURL:user.profileImageURL,
        role:user.role,
    };


    const token = JWT.sign(payload,secret);
    return token ;

}

//it varifies the payload which we make 
function validateToken(token){
    const payload = JWT.verify(token,secret);
    return payload;

}

module.exports ={
    createTokenForUser,
    validateToken,
}