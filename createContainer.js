const Docker = require("dockerode");
const get_port = require("./freePorts");
const saveContainerToDatabase = require("services/database/containers/createContainer");
const docker = new Docker();
//  TODO: rename the conf object to any other name
// assign to a free port
// when container created, store it's assigned port and it's id
// when the container deleted, remove the port from the db
async function editConfig(config) {
  // config object for the container configurations.
  // assign a port
  const freePort = await get_port();
  config = {
    ...config,
    User: "nobody",
    HostConfig: {
      PortBindings: {
        [`${freePort}/tcp`]: [
          {
            HostPort: freePort.toString(),
          },
        ],
      },
      Memory: 512 * 1024 * 1024,
      CpuShares: 512,
    },
    ExposedPorts: {
      [`${freePort}/tcp`]: {},
    },
  };
  console.log(config);
  return config;
}
async function createContainer(config = {}) {
  try {
    const conf = await editConfig(config);
    const container = await docker.createContainer(conf);
    // start the container
    await container.start();
    // get the container status
    const inspect = await container.inspect();
    const status = inspect.State.Status;
    console.log(status);
    conf.status = status;
    // save the container to the database
    await saveContainerToDatabase(conf);
    return container.id;
  } catch (err) {
    console.error("Error creating container:", err);
    throw err;
  }
}

module.exports = { createContainer };
