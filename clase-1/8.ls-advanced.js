const path = require('node:path');
const fs = require('node:fs/promises');
const pc = require('picocolors');

const folder = process.argv[2] ?? '.';

async function ls (folder) {
    let files;
    try {
        files = await fs.readdir(folder);
    } catch {
        console.error(pc.bgRed(`Error al leer el directorio ${folder}`));
        process.exit(1);
    }

    const filesPromise = files.map(async file => {
        const filePath = path.join(folder, file);
        let stats;
        try {
            stats = await fs.stat(filePath); // status - información del archivo
        } catch {
            console.log('No se pudo leer el archivo ${filePath}');
            process.exit(1);
        }

        const isDirectory = stats.isDirectory();
        const fileType = isDirectory ? 'd' : 'f';
        const fileZise = stats.size.toString();
        const fileModified = stats.mtime.toLocaleDateString();

        return `${fileType} ${pc.blue(file.padEnd(20))} ${pc.yellow(fileZise.padStart(10))} ${pc.cyan(fileModified)}`;
    });

    const filesInfo = await Promise.all(filesPromise);

    filesInfo.forEach(fileInfo => console.log(fileInfo));

}

ls(folder);