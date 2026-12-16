from tools.actions import ACTIONS

def run_command(text, commands):
    if text in commands.keys():
        action_name, delay = commands[text]
        actions = ACTIONS[action_name]
        actions()