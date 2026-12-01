
import axios from "axios";

export const uploadImage = async (img) => {
    try {
        const { data: { uploadURL } } = await axios.get(
            import.meta.env.VITE_SERVER_DOMAIN + "/get-upload-url"
        );

        await axios.put(uploadURL, img, {
            headers: {
                "Content-Type": "image/jpeg"
            }
        });

        return uploadURL.split("?")[0];

    } catch (error) {
        console.log("Image upload error:", error);
        return null;
    }
};
