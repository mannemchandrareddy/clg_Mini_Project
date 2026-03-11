const QRCode = require('qrcode');

const generateQRCode = async (data) => {
  try {
    const qrDataURL = await QRCode.toDataURL(data, {
      width: 400,
      margin: 2,
      color: {
        dark: '#1a1a2e',
        light: '#ffffff'
      },
      errorCorrectionLevel: 'H'
    });
    return qrDataURL;
  } catch (error) {
    throw new Error('QR code generation failed: ' + error.message);
  }
};

const generateQRBuffer = async (data) => {
  try {
    const buffer = await QRCode.toBuffer(data, {
      width: 600,
      margin: 2,
      color: {
        dark: '#1a1a2e',
        light: '#ffffff'
      },
      errorCorrectionLevel: 'H'
    });
    return buffer;
  } catch (error) {
    throw new Error('QR buffer generation failed: ' + error.message);
  }
};

module.exports = { generateQRCode, generateQRBuffer };
