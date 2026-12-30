// Product and profile photos are stored on imgbb; the API only keeps the link.
export const uploadImage = async (file) => {
    const key = process.env.REACT_APP_IMG;
    if (!key) throw new Error('Photo uploads are not set up. Add REACT_APP_IMG to your .env file.');

    const form = new FormData();
    form.append('image', file);

    let data;
    try {
        const response = await fetch(`https://api.imgbb.com/1/upload?key=${key}`, { method: 'POST', body: form });
        data = await response.json();
    } catch {
        throw new Error('The photo could not be uploaded');
    }
    if (!data?.data?.display_url) throw new Error('The photo could not be uploaded');
    return data.data.display_url;
};
