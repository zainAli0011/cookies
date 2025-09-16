import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

const dataFilePath = path.join(process.cwd(), 'data', 'cookies.json');

// Ensure the data directory exists
if (!fs.existsSync(path.join(process.cwd(), 'data'))) {
  fs.mkdirSync(path.join(process.cwd(), 'data'));
}

// Initialize cookies.json if it doesn't exist
if (!fs.existsSync(dataFilePath)) {
  fs.writeFileSync(dataFilePath, JSON.stringify([]));
}

export async function POST(request) {
  try {
    const { timestamp, cookie } = await request.json();

    console.log('Received request:', { timestamp, cookie });

    if (!timestamp || !cookie) {
      console.log('Validation failed: Missing timestamp or cookie');
      return NextResponse.json(
        { error: 'Both timestamp and cookie are required' },
        { status: 400 }
      );
    }

    // Read existing data
    console.log('Reading from file:', dataFilePath);
    const data = JSON.parse(fs.readFileSync(dataFilePath, 'utf8'));
    console.log('Current data:', data);
    
    // Add new cookie entry
    data.push({ timestamp, cookie });
    console.log('Updated data:', data);
    
    // Save updated data
    fs.writeFileSync(dataFilePath, JSON.stringify(data, null, 2));
    console.log('Data saved successfully');
    
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error in POST request:', error);
    return NextResponse.json(
      { error: 'Failed to store cookie: ' + error.message },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    const data = JSON.parse(fs.readFileSync(dataFilePath, 'utf8'));
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to retrieve cookies' },
      { status: 500 }
    );
  }
}
