import multer from "multer";
import path from "path";
import fs from "fs";

// dynamic storage based on advertisementId
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const advertisementId = req.params.advertisementId;
    const uploadPath = path.join(
      __dirname,
      `../../Uplodeees/Advertismentsss/${advertisementId}`
    );

    // create folder if not exists
    fs.mkdirSync(uploadPath, { recursive: true });

    cb(null, uploadPath);
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname)); // unique file name
  },
});

export const upload = multer({ storage });
