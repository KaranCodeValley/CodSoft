import multer from 'multer';

const storage = multer.memoryStorage();
export const singleUpload = multer({storage}).single("file");

// Optional file upload middleware
export const optionalFileUpload = (req, res, next) => {
  multer({storage}).single("file")(req, res, (err) => {
    if (err) {
      return res.status(400).json({ 
        message: 'File upload error', 
        success: false 
      });
    }
    next();
  });
};