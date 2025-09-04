import axios from "axios";
import https from "https";

const agent = new https.Agent({ rejectUnauthorized: false });

export const Log = async (stack, level, pkg, message) => {
  try {
    await axios.post(
      "https://20.244.56.144/evaluation-service/logs",
      {
        stack,
        level,
        package: pkg,
        message,
      },
      {
        headers: {
          Authorization: `Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJiaGF2YW5hZG9kZGk1QGdtYWlsLmNvbSIsImV4cCI6MTc1Njk2ODMzMSwiaWF0IjoxNzU2OTY3NDMxLCJpc3MiOiJBZmZvcmQgTWVkaWNhbCBUZWNobm9sb2dpZXMgUHJpdmF0ZSBMaW1pdGVkIiwianRpIjoiOWM3MzIyOWMtNGNlYy00YzgwLWI2ZWYtMDcxODBjOTNjMDFmIiwibG9jYWxlIjoiZW4tSU4iLCJuYW1lIjoiZG9kZGkgYmhhdmFuYSIsInN1YiI6ImJmMmI2YWNlLTYyMmEtNDQ1Ni05NzBiLTA3YmE2MWIxZGNjMyJ9LCJlbWFpbCI6ImJoYXZhbmFkb2RkaTVAZ21haWwuY29tIiwibmFtZSI6ImRvZGRpIGJoYXZhbmEiLCJyb2xsTm8iOiIyMmwzMWEwNTQ1IiwiYWNjZXNzQ29kZSI6Ill6dUplVSIsImNsaWVudElEIjoiYmYyYjZhY2UtNjIyYS00NDU2LTk3MGItMDdiYTYxYjFkY2MzIiwiY2xpZW50U2VjcmV0IjoiV0N6RnJCUGFUVGFhdVh1YSJ9.WnHYDu7JKux8ZzqkyotFMU9Gqlp67DOp5rZg-pJpRFc`
        },
        httpsAgent: agent
      }
    );
  } catch (error) {
    console.error("Failed to send log:", error.response?.status, error.response?.data || error.message);
  }
};
export default Log;