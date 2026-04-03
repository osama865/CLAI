Here is an example of how you can write unit tests using Jest for the given code:

```javascript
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

// Import Jest
const jest = require('jest');

// Mock the dockerode module
jest.mock('dockerode');

describe('exportContainer', () => {
  it('should export container', async () => {
    // Mock Docker container and stream
    const mockExportStream = {
      pipe: jest.fn().mockReturnThis(),
      on: jest.fn()
    };
    const mockContainer = {
      export: jest.fn().mockResolvedValue(mockExportStream)
    };
    docker.getContainer = jest.fn().mockReturnValue(mockContainer);

    // Mock fs module
    const mockCreateWriteStream = jest.fn();
    fs.createWriteStream = mockCreateWriteStream;

    // Set the expected export path
    const expectedExportPath = '/home/xenomorph/exported/container.tar';

    // Run the function
    const result = await exportContainer('containerName');

    // Check if the correct methods were called with the correct parameters
    expect(docker.getContainer).toHaveBeenCalledWith('containerName');
    expect(mockContainer.export).toHaveBeenCalled();
    expect(mockCreateWriteStream).toHaveBeenCalledWith(expectedExportPath);
    expect(mockExportStream.pipe).toHaveBeenCalledWith(
      mockCreateWriteStream.mock.results[0].value
    );

    // Check if the result is the expected export path
    expect(result).toBe(expectedExportPath);
  });

  it('should throw an error if exporting container fails', async () => {
    // Mock Docker container
    const mockContainer = {
      export: jest.fn().mockRejectedValue(new Error('Export failed'))
    };
    docker.getContainer = jest.fn().mockReturnValue(mockContainer);

    // Run the function and expect it to throw an error
    await expect(exportContainer('containerName')).rejects.toThrowError('Export failed');
  });
});
```

Make sure you have Jest installed (`npm install --save-dev jest`) and run the tests using the command: `jest`.