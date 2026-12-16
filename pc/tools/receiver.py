from pathlib import Path

from tools.actions import check_actions
from tools.read_json import read_json
from tools.dispatcher import run_command
from tools.audio_source import tcp_chunks
from tools.speech import load_model, build_grammar, Speech

COMMANDS_PATH = Path(__file__).resolve().parent.parent / 'config' / 'commands.json'
MODEL_PATH = Path(__file__).resolve().parent.parent / "models" / "vosk-model-small-ru-0.22"
HOST = '0.0.0.0'
PORT = 5000

def main():
    commands = read_json(COMMANDS_PATH)
    check_actions(commands)

    grammar = build_grammar(commands)
    model = load_model(MODEL_PATH)
    speech = Speech(model=model, grammar=grammar)

    try:
        
        for chunk in tcp_chunks(HOST, PORT):
            if chunk is None:
                text = speech.finish()
                if text:
                    print(" " * 70, end="\r")
                    print(f'Распознано (не полностью): {text}')
                    run_command(text,commands)
                    
                speech = Speech(model, grammar)
                continue

            result = speech.feed(chunk)
            if result is None:
                continue
            is_final, text = result
            if is_final:
                print(" " * 70, end="\r")
                print(f'Распознано: {text}')
                run_command(text,commands)
            else:
                print(text.ljust(70), end='\r')
    except KeyboardInterrupt:
        print('Выключаюсь')

if __name__ == "__main__": 
    main()