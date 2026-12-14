const config = {
  port : Number(process.env.PORT) || 3000, //Note: process.env.PORT is a string so remember to convert it to a number.
  environment : process.env.NODE_ENV || "development"
}

export default config;