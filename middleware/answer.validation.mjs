const answerValidation = (req, res, next) => {
    const body = req.body;
    if (!body.content || body.content.length > 300) {
      return res.status(400).json({
        message: "Invalid request data.",
      });
    }
    next();
  };
  
  export default answerValidation;