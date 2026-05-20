const path = require('path');
const {validateExtensions} = require('../Validators/file');
const {uploadFileToS3, signedUrl, deleteFileFromS3} = require('../utils/awsS3');
const {File} = require('../models'); 

const uploadFile = async (req, res, next) => {
    try{
        const {file} = req;
        
        if(!file){
            res.code = 400;
            throw new Error("File not selected");
        }

        const ext = path.extname(file.originalname);
        const isValideExt = validateExtensions(ext);
        if(!isValideExt){
            res.code = 400;
            throw new Error("Invalid file type");
        }

        const Key = await uploadFileToS3(file);
        if (Key) {
            const newFile = new File({
                key: Key,
                size: file.size,
                mimetype: file.mimetype,
                createdBy: req.user._id,
            });
            await newFile.save();
        }

        res.status(201).json({code: 201, status: true, message: 'File uploaded successfully', Key});
    }catch(error){
        next(error)
    }
}

const getSignedUrl = async (req, res, next) => {
    try{
        const {Key} = req.query;
                const Url = await signedUrl(Key);

        res.status(200).json({code: 200, status: true, message: 'Get signedUrl Successfull', data: {url: Url}})
    }catch(error){
        next(error)
    }
}

const deleteFile = async (req, res, next) => {
    try{
        const{Key} = req.query;
        await deleteFileFromS3(Key);
        await File.findOneAndDelete({Key});

        res.status(200).json({code: 200, status: true, message: "File deleted successfully"})
    }catch(error){
        next(error);
    }
}

module.exports = {uploadFile, getSignedUrl, deleteFile};