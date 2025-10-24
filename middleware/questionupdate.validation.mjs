const questionUpdateValidation = (req, res, next) => {
    const body = req.body;
  
    if (!body.title) {
      return res.status(400).json({
        message: "Title is required",
      });
    }
    if (!body.description) {
      return res.status(400).json({
        message: "Description is required",
      });
    }
  
    if (body.description.length < 10 || body.description.length > 100) {
      return res.status(400).json({
        message: "Description must be between 10 and 100 characters",
      });
    }
  
    next();
  };
  
  export default questionUpdateValidation;