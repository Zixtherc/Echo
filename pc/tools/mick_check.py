import socket
import struct
import wave
from pathlib import Path

HOST = '0.0.0.0'
PORT = 5000
SAMPLE_RATE = 16000
SECONDS = 10
BYTES_PER_SECOND = SAMPLE_RATE * 2
TARGET_BYTES = BYTES_PER_SECOND * SECONDS

WAV_PATH = Path(__file__).resolve().parent.parent / "samples" / "mic_check.wav"


def peak_of(data):
    data = data[:len(data) - (len(data) % 2)]
    if not data:
        return 0
    samples = struct.unpack(f"<{len(data) // 2}h", data)
    return max(abs(s) for s in samples)


def record():
    with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as server:
        server.setsockopt(socket.SOL_SOCKET, socket.SO_REUSEADDR, 1)
        server.bind((HOST, PORT))
        server.listen(1)

        print(f"Жду плату на порту {PORT}...")
        conn, addr = server.accept()

        with conn:
            print(f"Плата подключена: {addr}")
            print(f"ГОВОРИ, запись {SECONDS} секунд ")
            buffer = bytearray()
            seconds_shown = 0

            while len(buffer) < TARGET_BYTES:
                chunk = conn.recv(4096)
                if not chunk:
                    print("Плата отключилась раньше времени")
                    break
                buffer.extend(chunk)

                while len(buffer) >= (seconds_shown + 1) * BYTES_PER_SECOND:
                    start = seconds_shown * BYTES_PER_SECOND
                    piece = bytes(buffer[start:start + BYTES_PER_SECOND])
                    peak = peak_of(piece)
                    bar = "#" * int(peak / 32768 * 40)
                    seconds_shown += 1
                    print(f"{seconds_shown:2d} с | пик {peak:5d} | {bar}")

    data = bytes(buffer[:TARGET_BYTES])
    return data[:len(data) - (len(data) % 2)]


def main():
    data = record()
    if not data:
        raise SystemExit("Данных нет")

    peak = peak_of(data)
    print(f"Общий пик: {peak} из 32768 ({peak / 32768 * 100:.1f}%)")
    if peak < 100:
        print("Почти ноль: микрофон ничего не слышит")
    elif peak > 30000:
        print("Почти максимум: звук клиппится, в прошивке >> 16 вместо >> 14")
    else:
        print("Уровень нормальный")

    WAV_PATH.parent.mkdir(exist_ok=True)
    with wave.open(str(WAV_PATH), "wb") as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(SAMPLE_RATE)
        wf.writeframes(data)
    print(f"Запись сохранена, послушай: {WAV_PATH}")


if __name__ == "__main__":
    main()