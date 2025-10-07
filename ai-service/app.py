from flask import Flask, request, jsonify
app = Flask(__name__)
@app.route('/analyze', methods=['POST'])
def analyze():
    data = request.json or {}
    solved = data.get('solved', 0)
    suggestions = []
    if solved < 100:
        suggestions = ["Focus on fundamentals: arrays, strings, sorting."]
    elif solved < 300:
        suggestions = ["Practice Dynamic Programming and Graphs."]
    else:
        suggestions = ["Polish system design and optimization."]
    return jsonify({"ok": True, "suggestions": suggestions, "summary": f"Problems solved: {solved}"})
if __name__ == '__main__':
    app.run(host='0.0.0.0', port=7000, debug=True)
