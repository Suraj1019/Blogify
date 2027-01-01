const VIDEO_URL = /\/video\/upload\/|\.(mp4|webm|ogv|ogg|mov|m4v)(\?|#|$)/i;

export const isVideo = (url) => VIDEO_URL.test(url);
