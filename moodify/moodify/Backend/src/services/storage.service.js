const ImageKit = require("@imagekit/nodejs").default

const client = new ImageKit({
    privateKey: process.env.IMAGEKIT_PRIVATE_KEY
})

async function uploadFile({ buffer, filename, folder = "" }) {

    const file = await client.files.upload({
        file: await ImageKit.toFile(Buffer.from(buffer)), // convert the buffer to a file that can be uploaded to imagekit
        fileName: filename,  // the name of the file that will be stored in imagekit
        folder
    })

    return file

}

module.exports = { uploadFile }