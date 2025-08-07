module.exports = async (req, res) => {
  const { prompt } = req.query;

  if (!prompt) {
    return res.status(400).json({ error: "Prompt is required" });
  }

  res.status(200).json({
    message: "生成成功",
    input: prompt,
    result: `你输入的关键词是：${prompt}`
  });
};