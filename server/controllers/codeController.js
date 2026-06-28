const axios = require("axios");

exports.runCode = async (req, res) => {
  try {
    const { language, version, code } = req.body;

    const response = await axios.post("https://emkc.org/api/v2/piston/execute", {
      language,
      version,
      files: [
        {
          content: code,
        },
      ],
    });

    res.json(response.data);
  } catch (error) {
    console.error(error.response?.data || error.message);

    res.status(500).json({
      error: "Code execution failed",
    });
  }
};