import ImageKit from "@imagekit/nodejs"
import { config } from '../config/config.js';


const client = new ImageKit({
    privateKey: config.IMAGEKIT_PRIVATE_KEY,
});

export async function uploadFile({ buffer, fileName, folder = "" }) {

    const file = await client.files.upload({
        file: await ImageKit.toFile(buffer), // convert the buffer to a file that can be uploaded to imagekit
        fileName, // the name of the file that will be stored in imagekit
        folder
    })

    return file

}

