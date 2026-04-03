Sure! Here's an example of how you can write unit tests for the given code using Jest:

```javascript
const Docker = require("dockerode");
const get_port = require("./freePorts");
const saveContainerToDatabase = require("services/database/containers/createContainer");

jest.mock("dockerode");
jest.mock("./freePorts");
jest.mock("services/database/containers/createContainer");

const docker = new Docker();
const { createContainer } = require("./yourModule");

describe("createContainer", () => {
  let config;

  beforeEach(() => {
    config = {
      // mock relevant properties for the config object
      User: "nobody",
      HostConfig: {
        PortBindings: {},
        Memory: 0,
        CpuShares: 0,
      },
      ExposedPorts: {},
    };

    jest.clearAllMocks();
  });

  it("should create and start a container", async () => {
    // Mock implementation for the external dependencies
    get_port.mockResolvedValueOnce(12345);
    docker.createContainer.mockResolvedValueOnce({ id: "containerId", start: jest.fn() });
    docker.createContainer.mockResolvedValueOnce({
      inspect: jest.fn().mockResolvedValueOnce({ State: { Status: "created" } }),
    });
    saveContainerToDatabase.mockResolvedValueOnce();

    const result = await createContainer(config);

    expect(get_port).toHaveBeenCalled();
    expect(docker.createContainer).toHaveBeenCalledWith({
      User: "nobody",
      HostConfig: {
        PortBindings: {
          "12345/tcp": [{ HostPort: "12345" }],
        },
        Memory: 536870912,
        CpuShares: 512,
      },
      ExposedPorts: {
        "12345/tcp": {},
      },
    });
    expect(docker.createContainer).toHaveBeenCalledTimes(1);
    expect(docker.createContainer().start).toHaveBeenCalled();
    expect(docker.createContainer().inspect).toHaveBeenCalled();
    expect(saveContainerToDatabase).toHaveBeenCalledWith({
      User: "nobody",
      HostConfig: {
        PortBindings: {
          "12345/tcp": [{ HostPort: "12345" }],
        },
        Memory: 536870912,
        CpuShares: 512,
      },
      ExposedPorts: {
        "12345/tcp": {},
      },
      status: "created",
    });
    expect(result).toBe("containerId");
  });

  it("should handle error during container creation", async () => {
    const error = new Error("Failed to create container");
    docker.createContainer.mockRejectedValueOnce(error);

    await expect(createContainer(config)).rejects.toThrow("Error creating container: Failed to create container");
    expect(console.error).toHaveBeenCalledWith("Error creating container:", error);
  });
});
```

Make sure to install Jest (`npm install --save-dev jest`) and update the test file path in the `require` statements accordingly.