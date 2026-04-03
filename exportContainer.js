const Docker = require('dockerode');
const fs = require('fs');
const docker = new Docker();

async function exportContainer(containerName) {
  try {
    const container = docker.getContainer(containerName);
    const exportStream = await container.export();
    const exportPath = '/home/xenomorph/exported/container.tar'; // Specify the path to save the exported container
    await new Promise((resolve, reject) => {
      exportStream.pipe(fs.createWriteStream(exportPath))
        .on('finish', resolve)
        .on('error', reject);
    });
    return exportPath;
  } catch (err) {
    console.error('Error exporting container:', err);
    throw err;
  }
}

module.exports = { exportContainer };