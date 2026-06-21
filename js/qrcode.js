/* ===========================================================
   INVITEE — QR Code System
   Uses the "qrcode" CDN library (QRCode.toCanvas / toDataURL).
   100% client-side, no server calls.
=========================================================== */

function generateQRCode(containerEl, text, opts){
  if(!containerEl || !window.QRCode) return null;
  containerEl.innerHTML = '';
  const canvas = document.createElement('canvas');
  containerEl.appendChild(canvas);
  QRCode.toCanvas(canvas, text, Object.assign({
    width: 200,
    margin: 2,
    color: { dark:'#15131f', light:'#ffffff' }
  }, opts || {}), function(err){
    if(err) console.error('QR generation failed:', err);
  });
  return canvas;
}

function downloadQRCode(canvas, filename){
  if(!canvas) return;
  const link = document.createElement('a');
  link.download = filename || 'invitation-qrcode.png';
  link.href = canvas.toDataURL('image/png');
  link.click();
  showToast && showToast('QR code downloaded', 'fa-download');
}

function printQRCode(canvas, label){
  if(!canvas) return;
  const dataUrl = canvas.toDataURL('image/png');
  const win = window.open('', '_blank', 'width=420,height=560');
  win.document.write(`
    <html><head><title>Print QR Code</title>
    <style>
      body{font-family:sans-serif;display:flex;flex-direction:column;align-items:center;justify-content:center;height:100vh;margin:0;}
      img{width:260px;height:260px;}
      p{margin-top:16px;font-size:14px;color:#444;}
    </style></head>
    <body>
      <img src="${dataUrl}" />
      <p>${label || 'Scan to view invitation'}</p>
      <script>window.onload = () => { window.print(); }</script>
    </body></html>
  `);
  win.document.close();
}

window.generateQRCode = generateQRCode;
window.downloadQRCode = downloadQRCode;
window.printQRCode = printQRCode;
