const Docker = require('dockerode');

async function executeCommandInContainer(containerName, cmd) {
  try {
    const docker = new Docker();
    const container = docker.getContainer(containerName);

    const exec = await container.exec(cmd);

    const stream = await exec.start();

    let output = '';
    stream.on('data', (chunk) => {
      output += chunk.toString();
    });

    await new Promise((resolve, reject) => {
      stream.on('end', resolve);
      stream.on('error', reject);
    });

    console.log(output);
    return output;
  } catch (error) {
    throw error;
  }
}

module.exports = {
  executeCommandInContainer
};