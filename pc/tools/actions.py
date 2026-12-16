import webbrowser, ctypes, subprocess, threading, time

user32 = ctypes.windll.user32

VK_MEDIA_PLAY_PAUSE = 0xB3
VK_MEDIA_NEXT_TRACK = 0xB0
VK_MEDIA_PREV_TRACK = 0xB1
VK_VOLUME_UP = 0xAF
VK_VOLUME_DOWN = 0xAE
KEYEVENTF_EXTENDEDKEY = 0x0001
KEYEVENTF_KEYUP = 0x0002

pending_timers = []


def schedule_action(func, delay):
    timer = threading.Timer(delay, func) 
    pending_timers.append(timer)
    timer.start()

def press_key(vk):
    user32.keybd_event(vk, 0, KEYEVENTF_EXTENDEDKEY, 0)
    user32.keybd_event(vk, 0, KEYEVENTF_EXTENDEDKEY | KEYEVENTF_KEYUP, 0)




def pc_power_off():
    schedule_action(
        lambda: subprocess.run(["shutdown", "/s", "/t", "0"]),
        7.5
    )
    print("[ЗАГЛУШКА] выключение компьютера")

def resterpc():
    schedule_action(
        lambda: subprocess.run(["shutdown", "/r", "/t", "0"]),
        7.5
       )
    print("перезагрузка компьютера")  

def pc_lock():
    user32.LockWorkStation()

def cancel():
    for timer in pending_timers:
        timer.cancel()
    pending_timers.clear()
    print('Отменено')

def media_playORpause():
    press_key(VK_MEDIA_PLAY_PAUSE)

def media_next():
    press_key(VK_MEDIA_NEXT_TRACK)

def media_prev():
    press_key(VK_MEDIA_PREV_TRACK)

def media_up():
    press_key(VK_VOLUME_UP)

def media_down():
    press_key(VK_VOLUME_DOWN)

def open_browser():
    webbrowser.open('https://www.google.com')

def open_telegram():
    webbrowser.open("https://t.me")

def open_visal_studio_code():
    subprocess.Popen("code", shell=True)


ACTIONS = {
    'pc_power_off': pc_power_off,
    'pc_restart': resterpc,
    'pc_lock': pc_lock,
    'cancel': cancel,

    'media_play': media_playORpause,
    'media_next': media_next,
    'media_prev': media_prev,
    'media_up': media_up,
    'media_down': media_down,

    'open_browser': open_browser,
    'open_telegram': open_telegram,
    'open_vscode': open_visal_studio_code,
}

def check_actions(commands):
    for phrase, (action_name, _) in commands.items():
        if action_name not in ACTIONS:
            raise SystemExit(f'Действия {action_name} для фразы {phrase} нет в ACTIONS')
        