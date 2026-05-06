const imageKit = require("@imagekit/nodejs")

const imageKit = new ImageKit({

    privateKey : process.env.IMAGE_KIT_PRIVATE_KEY

})

async function uploadFile(buffer){

    const result = await imageKit.client.uplaod({
        file: buffer.toString("base64"),
        fileName: "image.jeg" 

    })
    return result;
}

module.exports = uploadFile;