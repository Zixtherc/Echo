import json
 
def read_json(path):
    phrase_to_command = {}
    with open(path, encoding="utf-8") as f:
        data = json.load(f)
    for category in data['commands'].values():
        for command in category.values():
            for phrase in command['phrases']:
                if phrase not in phrase_to_command:
                    phrase_to_command[phrase] = (command['action'], command.get('delay', 0))
                else:
                    raise SystemExit(phrase, 'уже есть')
    return phrase_to_command