import multer from 'multer';

const MIMES_IMAGEM = ['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/svg+xml'];
const MIMES_DOCUMENTO = [
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
];

function criarUpload({ mimes, maxSize }) {
  return multer({
    storage: multer.memoryStorage(),
    limits: { fileSize: maxSize },
    fileFilter: (req, file, cb) => {
      if (mimes.includes(file.mimetype)) {
        cb(null, true);
      } else {
        cb(new Error(`Formato não permitido. Aceitos: ${mimes.join(', ')}`), false);
      }
    },
  });
}

function criarHandler(uploader, maxSizeLabel) {
  return (req, res, next) => {
    uploader(req, res, (err) => {
      if (err instanceof multer.MulterError) {
        if (err.code === 'LIMIT_FILE_SIZE') {
          return res.status(400).json({
            error: `Arquivo excede o tamanho máximo permitido (${maxSizeLabel}).`,
          });
        }
        return res.status(400).json({ error: err.message });
      }
      if (err) return res.status(400).json({ error: err.message });
      next();
    });
  };
}

const uploadImagem = criarUpload({ mimes: MIMES_IMAGEM, maxSize: 5 * 1024 * 1024 });

export const uploadImagemHandler = (fieldName) =>
  criarHandler(uploadImagem.single(fieldName), '5 MB');