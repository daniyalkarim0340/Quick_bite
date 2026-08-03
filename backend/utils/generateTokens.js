import jwt from 'jsonwebtoken';

const generateAccessToken = (user) => {
    return jwt.sign({
        userid: user._id,
        name: user.name,
    }, process.env.JWT_ACCESS_SECRET, { expiresIn: '15m' })
}

const generateRefreshToken = (user) => {
    return jwt.sign({
        userid: user._id,
        name: user.name,
    }, process.env.JWT_REFRESH_SECRET, { expiresIn: '15d' })
}

export { generateAccessToken, generateRefreshToken }