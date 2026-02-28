import env from "dotenv"
env.config();

const dotenv = {
    PORT : process.env.PORT,
    MONGODB_URL : process.env.MONGODB_URL,
    SECRET : process.env.SECRET
}

export default dotenv;