#!/usr/bin/env python3
import os
import subprocess
import signal
import sys
from flask import Flask
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

# Global variable to store the Next.js process
nextjs_process = None

def start_nextjs():
    """Start the Next.js application"""
    global nextjs_process
    try:
        # Change to the project directory
        os.chdir('/home/ubuntu/Genius-App-Builder-22')
        
        # Start Next.js in production mode
        nextjs_process = subprocess.Popen(
            ['npm', 'start'],
            stdout=subprocess.PIPE,
            stderr=subprocess.PIPE,
            preexec_fn=os.setsid
        )
        
        print("Next.js application started successfully")
        return True
    except Exception as e:
        print(f"Error starting Next.js: {e}")
        return False

def stop_nextjs():
    """Stop the Next.js application"""
    global nextjs_process
    if nextjs_process:
        try:
            # Kill the process group to ensure all child processes are terminated
            os.killpg(os.getpgid(nextjs_process.pid), signal.SIGTERM)
            nextjs_process.wait(timeout=10)
        except Exception as e:
            print(f"Error stopping Next.js: {e}")
            try:
                os.killpg(os.getpgid(nextjs_process.pid), signal.SIGKILL)
            except:
                pass
        finally:
            nextjs_process = None

@app.route('/')
def index():
    return '''
    <html>
    <head>
        <title>Genius App Builder - Enhanced Dashboard</title>
        <style>
            body { 
                font-family: Arial, sans-serif; 
                max-width: 800px; 
                margin: 50px auto; 
                padding: 20px;
                background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                color: white;
                text-align: center;
            }
            .container {
                background: rgba(255,255,255,0.1);
                padding: 40px;
                border-radius: 20px;
                backdrop-filter: blur(10px);
            }
            h1 { color: #fff; margin-bottom: 20px; }
            .features {
                text-align: left;
                margin: 30px 0;
            }
            .feature {
                margin: 10px 0;
                padding: 10px;
                background: rgba(255,255,255,0.1);
                border-radius: 5px;
            }
            a {
                display: inline-block;
                background: #4CAF50;
                color: white;
                padding: 15px 30px;
                text-decoration: none;
                border-radius: 25px;
                margin: 10px;
                transition: all 0.3s ease;
            }
            a:hover {
                background: #45a049;
                transform: translateY(-2px);
            }
        </style>
    </head>
    <body>
        <div class="container">
            <h1>🚀 Genius App Builder - Enhanced Professional Dashboard</h1>
            <p>تم تطوير لوحة التحكم بنجاح مع الميزات الجديدة!</p>
            
            <div class="features">
                <h3>✨ الميزات الجديدة:</h3>
                <div class="feature">📱 واجهة مستخدم احترافية ومحسنة</div>
                <div class="feature">🎨 تصميم حديث وتفاعلي</div>
                <div class="feature">⚡ معاينة مباشرة للتطبيق المولد</div>
                <div class="feature">🔧 إمكانية التعديل على التطبيق من نفس الصفحة</div>
                <div class="feature">🎯 تجربة مستخدم محسنة وفعالة</div>
                <div class="feature">🔄 دعم Android v2 embedding</div>
                <div class="feature">📊 إحصائيات وتحليلات متقدمة</div>
            </div>
            
            <p><strong>ملاحظة:</strong> التطبيق يعمل على Next.js ويحتاج إلى تشغيل منفصل</p>
            
            <a href="http://localhost:3000" target="_blank">🌐 فتح التطبيق</a>
            <a href="http://localhost:3000/dashboard" target="_blank">⚙️ لوحة التحكم المحسنة</a>
        </div>
    </body>
    </html>
    '''

@app.route('/health')
def health():
    return {'status': 'healthy', 'nextjs_running': nextjs_process is not None}

def signal_handler(sig, frame):
    """Handle shutdown signals"""
    print('Shutting down gracefully...')
    stop_nextjs()
    sys.exit(0)

if __name__ == '__main__':
    # Register signal handlers for graceful shutdown
    signal.signal(signal.SIGINT, signal_handler)
    signal.signal(signal.SIGTERM, signal_handler)
    
    # Start Next.js application
    if start_nextjs():
        print("Starting Flask wrapper...")
        try:
            app.run(host='0.0.0.0', port=5000, debug=False)
        finally:
            stop_nextjs()
    else:
        print("Failed to start Next.js application")
        sys.exit(1)
