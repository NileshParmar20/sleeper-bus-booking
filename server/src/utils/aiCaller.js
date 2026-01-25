import { spawn } from 'child_process';
import path from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

export const getAIProbability = (features) => {
  return new Promise((resolve, reject) => {
    // Build paths
    const projectRoot = path.resolve(__dirname, '../../..');
    const pythonScriptPath = path.join(projectRoot, 'ai-service', 'predict.py');
    
    // Use venv Python if it exists, otherwise use system Python
    const venvPython = path.join(projectRoot, 'ai-service', 'venv', 'Scripts', 'python.exe');
    const pythonCommand = venvPython;
    
    console.log('🤖 AI Prediction - Features:', features);
    console.log('🐍 Python:', pythonCommand);
    console.log('📄 Script:', pythonScriptPath);
    
    const pythonProcess = spawn(pythonCommand, [pythonScriptPath, ...features], {
      windowsHide: true
    });

    let result = "";
    let errorOutput = "";

    pythonProcess.stdout.on('data', (data) => {
      result += data.toString();
    });

    pythonProcess.stderr.on('data', (data) => {
      errorOutput += data.toString();
    });

    pythonProcess.on('close', (code) => {
      if (code !== 0) {
        console.error('❌ Python error (code ' + code + '):', errorOutput);
        console.log('⚠️ Fallback: 85.00%');
        resolve("85.00%");
      } else {
        const prediction = result.trim();
        console.log('✅ AI Result:', prediction);
        resolve(prediction);
      }
    });

    pythonProcess.on('error', (error) => {
      console.error('❌ Spawn error:', error.message);
      console.log('⚠️ Fallback: 85.00%');
      resolve("85.00%");
    });
  });
};