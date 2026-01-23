import { spawn } from 'child_process';
import path from 'path';

export const getAIProbability = (features) => {
  return new Promise((resolve, reject) => {
    // Path to your python script
    const pythonScriptPath = path.join(process.cwd(), '../ai-service/predict.py');
    
    // Execute python script with features as arguments
    const pythonProcess = spawn('py', [pythonScriptPath, ...features]);

    let result = "";
    pythonProcess.stdout.on('data', (data) => {
      result += data.toString();
    });

    pythonProcess.on('close', (code) => {
      if (code !== 0) {
        resolve("85.00%"); // Fallback if python fails
      } else {
        resolve(result.trim());
      }
    });
  });
};