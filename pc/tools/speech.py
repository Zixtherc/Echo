import json
from vosk import Model, KaldiRecognizer

def load_model(path):
    if not path.exists(): 
        raise SystemExit(f"Модель не найдена: {path}")
    model = Model(str(path))
    return model

def build_grammar(commands):
    grammar = json.dumps(list(commands) + ["[unk]"], ensure_ascii=False)
    return grammar

class Speech:
    def __init__(self, model, grammar):
        self.recognizer = KaldiRecognizer(model, 16000, grammar)
        self.leftover = b""
        self.last_partial = ''

    def feed(self, chunk):
        data = self.leftover + chunk
        usable = len(data) - (len(data) % 2)
        self.leftover = data[usable:]
        if not usable:
            return None
        
        if self.recognizer.AcceptWaveform(data[:usable]):
            text = json.loads(self.recognizer.Result()).get("text", "")
            self.last_partial = ''
            if text:
                return (True,text)
            return None
        
        partial = json.loads(self.recognizer.PartialResult()).get('partial', '')
        if partial and partial != self.last_partial:
            self.last_partial = partial
            return (False, partial)
        return None

    def finish(self):
        return json.loads(self.recognizer.FinalResult()).get("text", "")