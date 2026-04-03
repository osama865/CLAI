const Docker = require('dockerode');
const docker = new Docker();

async function getContainerLogs(containerName) {
  try {
    const container = docker.getContainer(containerName);

    const logs = await container.logs({
      stdout: true,
      stderr: true,
      exec: true,
    });
    console.log(logs.toString());
    return logs.toString();
  } catch (err) {
    console.error('Error getting container logs:', err);
    throw err;
  }
}

module.exports = { getContainerLogs };