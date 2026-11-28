// Печатает QR-код ссылки в терминале, чтобы открыть приложение с телефона камерой.
import qrcode from 'qrcode-terminal'
const url = process.argv[2]
if (url) qrcode.generate(url, { small: true }, (q) => console.log(q))
