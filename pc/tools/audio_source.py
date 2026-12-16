import socket

def tcp_chunks(host, port):
    with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as server:
        server.setsockopt(socket.SOL_SOCKET, socket.SO_REUSEADDR, 1)
        server.bind((host, port))
        server.listen(1)
        while True:
            print(f"Ожидание подключения платы на порту {port}...")
            conn, addr = server.accept()
            with conn:
                while True:
                    try:
                        chunk = conn.recv(4096)
                        if not chunk:
                            break
                        
                        yield chunk
                            
                    except OSError:
                        print('Соединение прервано')
                        break
            yield None    