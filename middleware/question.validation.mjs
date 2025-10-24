const questionValidation = (req, res, next) => {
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
    if (!body.category) {
      return res.status(400).json({
        message: "Category is required",
      });
    }
  
    if (body.description.length < 10 || body.description.length > 100) {
      return res.status(400).json({
        message: "Description must be between 500 and 1000 characters",
      });
    }
  
    const questionCategoryList = [
      "Geography",
      "history",
      "science",
      "sports",
      "music",
      "travelling",
      "movies",
      "miscellaneous",
      "technology",
      "cuisine",
      "literature",
    ];
    if (!questionCategoryList.includes(body.category)) {
      return res.status(400).json({
        message: "Invalid category",
      });
    }
  
    next();
  };
  
  export default questionValidation;