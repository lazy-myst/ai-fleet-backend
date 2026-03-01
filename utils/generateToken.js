import jwt from "jsonwebtoken";

const generateToken = (userInfo) => {
  const accessTokenExpiration = process.env.ACCESS_TOKEN_EXPIRATION || "30d";

  const accessToken = jwt.sign(
    {
      user: {
        email: userInfo.email,
        userId: userInfo._id,
        role: userInfo.userRole,
      },
    },
    process.env.SECRET_KEY,
    {
      expiresIn: accessTokenExpiration,
    },
  );
  return accessToken;
};

export { generateToken };
