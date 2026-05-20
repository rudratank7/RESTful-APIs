const {PutObjectCommand, S3Client, GetObjectCommand, DeleteObjectCommand} = require('@aws-sdk/client-s3');
const {awsRegion, awsAccessKeyId, awsSecretAccessKey, AWS_BUCKET_NAME} = require('../config/keys');
const generateCode = require('../utils/generateCode');
const {getSignedUrl} = require("@aws-sdk/s3-request-presigner")

const client = new S3Client({
    region: awsRegion,
    credentials: {
        accessKeyId: awsAccessKeyId,
        secretAccessKey: awsSecretAccessKey
    }
})

const uploadFileToS3 = async (req, res, next) => {
    const Key = `${generateCode(12)}_${Date.now()}${ext}`;

    const params = {
        Bucket: AWS_BUCKET_NAME,
        Body: File.Buffer,
        Key,
        ContentType: File.mimetype
    }
    const Command = new PutObjectCommand(params);
    try{
        await client.send(Command);
        return Key;
    }catch(error){
        next(Error)
    }
}

const signedUrl = async (Key) => {
    const params = {
        Bucket: AWS_BUCKET_NAME,
        Key,
    }
    const command = new GetObjectCommand(params);
    try{
        const Url = await getSignedUrl(client, command, {expiresIn: 60});
        return Url;
    }catch(error){
        next(error);
    }
}

const deleteFileFromS3 = async (Key) => {
    const params = {
        Bucket: AWS_BUCKET_NAME,
        Key
    }
    const command = new DeleteObjectCommand(params);
    try{
        await client.send(command);
        return;
    }catch(error){
        console.log(error)
    }
}

module.exports = {uploadFileToS3, signedUrl, deleteFileFromS3};