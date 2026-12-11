importScripts('./qrcode.js');

self.onmessage = ({ data: address }) => {
  const qr = qrcode(0, 'M');
  qr.addData(address);
  qr.make();
  self.postMessage(qr.createSvgTag({ cellSize: 4, margin: 16, scalable: true }));
};
