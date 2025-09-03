from flask import Flask, jsonify, request

import time
import random
from datetime import datetime

app = Flask(__name__)

@app.route('/')
def home():
    return jsonify({
        'message': 'Greetings from Python!',
        'server': 'Flask + Gunicorn',
        'timestamp': datetime.now().isoformat(),
        'state': 'Running!'
    })

@app.route('/traffic')
def traffic():
    start = time.time()
    
    # Simulamos experimento científico complejo
    res = sum(random.random() for _ in range(1000000))
    
    elapsed_time = (time.time() - start) * 1000
    
    return jsonify({
        'message': "Work done from Python!",
        'server': "Flask + Gunicorn",
        'time_ms': elapsed_time,
    })

@app.route('/python')
def python():
    return jsonify({
        'message': 'PYTHON!'
    })

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=3000)