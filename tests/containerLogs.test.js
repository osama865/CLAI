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
    return logs.toString();
  } catch (err) {
    console.error('Error getting container logs:', err);
    throw err;
  }
}

module.exports = { getContainerLogs };

// Unit tests using Jest
const Docker = require('dockerode');
const { getContainerLogs } = require('./your-module-file');

jest.mock('dockerode');

describe('getContainerLogs', () => {
  beforeEach(() => {
    Docker.mockClear();
  });

  test('should return container logs as string', async () => {
    const containerName = 'test-container';
    const logString = 'This is a log';
    const container = {
      logs: jest.fn().mockResolvedValue(logString),
    };
    Docker.mockImplementation(() => {
      return {
        getContainer: jest.fn().mockReturnValue(container),
      };
    });

    const logs = await getContainerLogs(containerName);

    expect(Docker).toHaveBeenCalledTimes(1);
    expect(Docker).toHaveBeenCalledWith();
    expect(container.logs).toHaveBeenCalledTimes(1);
    expect(container.logs).toHaveBeenCalledWith({
      stdout: true,
      stderr: true,
      exec: true,
    });
    expect(logs).toBe(logString);
  });

  test('should throw an error when getting container logs fails', async () => {
    const containerName = 'test-container';
    const errorMessage = 'Failed to get container logs';
    const container = {
      logs: jest.fn().mockRejectedValue(new Error(errorMessage)),
    };
    Docker.mockImplementation(() => {
      return {
        getContainer: jest.fn().mockReturnValue(container),
      };
    });

    await expect(getContainerLogs(containerName)).rejects.toThrow(errorMessage);
    expect(Docker).toHaveBeenCalledTimes(1);
    expect(Docker).toHaveBeenCalledWith();
    expect(container.logs).toHaveBeenCalledTimes(1);
    expect(container.logs).toHaveBeenCalledWith({
      stdout: true,
      stderr: true,
      exec: true,
    });
  });
});