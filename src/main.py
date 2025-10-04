from flask import Flask
import subprocess
import os
import signal
import sys

app = Flask(__name__)

# Start the Next.js server
nextjs_process = None

def start_nextjs():
    global nextjs_process
    try:
        # Change to the project directory
        os.chdir('/home/ubuntu/Genius-App-Builder-22')
        
        # Start the Next.js production server
        nextjs_process = subprocess.Popen(['npm', 'start'], 
                                        stdout=subprocess.PIPE, 
                                        stderr=subprocess.PIPE)
        print("Next.js server started")
    except Exception as e:
        print(f"Error starting Next.js server: {e}")

def signal_handler(sig, frame):
    global nextjs_process
    if nextjs_process:
        nextjs_process.terminate()
    sys.exit(0)

signal.signal(signal.SIGINT, signal_handler)
signal.signal(signal.SIGTERM, signal_handler)

@app.route('/')
def index():
    return '''
    <html>
    <head>
        <title>Genius App Builder</title>
        <meta http-equiv="refresh" content="0; url=http://localhost:3000">
    </head>
    <body>
        <p>Redirecting to Genius App Builder...</p>
        <p>If you are not redirected automatically, <a href="http://localhost:3000">click here</a>.</p>
    </body>
    </html>
    '''

if __name__ == '__main__':
    start_nextjs()
    app.run(host='0.0.0.0', port=5000, debug=False)
