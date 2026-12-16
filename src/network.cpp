#include "network.h"

WebServer server(80);
// String pendingSsid = "";
// String pendingPass = "";
String pendingSsid = "";
String pendingPass = "";
WiFiClient client;
unsigned long lastTry = 0;

bool formCheck = true;
IPAddress serverIp(192, 168, 0, 42);
const int serverPort = 5000;
enum NetState { NET_IDLE, NET_CONNECTING, NET_OK, NET_FAIL };
NetState netState = NET_CONNECTING;
unsigned long connectStart = 0;


const char index_html[] = 
  "<!DOCTYPE html>"
  "<html>"
  "<head>"
    "<meta name='viewport' content='width=device-width, initial-scale=1'>"
    "<meta charset='UTF-8'>"
    "<title>ESP32 Setup</title>"
    "<style>"
      "body { font-family: Arial, sans-serif; margin: 20px; text-align: center; background-color: #f4f4f9; }"
      "form { display: inline-block; text-align: left; background: #fff; padding: 20px; border-radius: 8px; box-shadow: 0 2px 5px rgba(0,0,0,0.2); }"
      "input[type=text], input[type=password] { width: 100%; padding: 8px; margin: 8px 0; box-sizing: border-box; border: 1px solid #ccc; border-radius: 4px; }"
      "input[type=submit] { width: 100%; background-color: #4CAF50; color: white; padding: 10px; border: none; border-radius: 4px; cursor: pointer; margin-top: 10px; }"
      "input[type=submit]:hover { background-color: #45a049; }"
    "</style>"
  "</head>"
  "<body>"
    "<h2>ESP32 Wi-Fi Setup</h2>"
    "<p id='err' style='display:none;color:#c00'>Could not connect. Check the name and password (2.4 GHz only).</p>"
    "<form action='/connect' method='POST'>"
      "<p>Enter network name and password:</p>"
      "<label for='ssid'>SSID:</label><br>"
      "<input type='text' id='ssid' name='ssid' placeholder='Network Name' required><br>"
      "<label for='password'>Password:</label><br>"
      "<input type='password' id='password' name='password' placeholder='Password'><br>"
      "<input type='submit' value='Connect'>"
    "</form>"
    "<script>if(location.search.indexOf('err')>-1)document.getElementById('err').style.display='block';</script>"
  "</body>"
  "</html>";

const char wait_html[] = R"rawliteral(
<!DOCTYPE html><html><head><meta charset='UTF-8'>
<meta name='viewport' content='width=device-width, initial-scale=1'>
<title>Connecting</title></head>
<body style='font-family:Arial;text-align:center;margin-top:40px'>
<h3 id='msg'>Подключаюсь...</h3>
<script>
function poll(){
  fetch('/status').then(r => r.text()).then(s => {
    if (s === 'ok') document.getElementById('msg').textContent = 'Подключено!';
    else if (s === 'fail') location.href = '/?err=1';
    else setTimeout(poll, 1000);
  }).catch(() => setTimeout(poll, 1000));
}
setTimeout(poll, 1500);
</script></body></html>
)rawliteral";

void startNet(const char* ssid, const char* password){
    WiFi.mode(WIFI_AP_STA);
    bool ok = WiFi.softAP(ssid, password);
    Serial.println(ssid);
    Serial.println(ok);
}

void initServer(){
    server.on("/", HTTP_GET,[](){
        server.send(200, "text/html", index_html);
    });

    server.on("/connect", HTTP_POST, [](){
        pendingSsid = server.arg("ssid");
        pendingPass = server.arg("password");
        formCheck = true;
        netState = NET_CONNECTING;
        server.send(200, "text/html; charset=utf-8", wait_html);
    });

    server.on("/status", HTTP_GET, [](){
        const char* s = netState == NET_OK ? "ok"
            : netState == NET_FAIL ? "fail" : "connecting";
        server.send(200, "text/plain", s);
    });

    server.begin();
}

void keepConnection(){
    if(netState != NET_OK) return;
    if(client.connected()) return;
    if(millis() - lastTry < 3000) return;
    lastTry = millis();
    bool ok = client.connect(serverIp, serverPort, 500);
    if (ok) client.setNoDelay(true);
    Serial.println(ok ? "Комп: подключено" : "Комп: не удалось");
}

void sendAudio(const uint8_t* data, size_t len){
    if (client.connected()) client.write(data, len);
}

void handleServer(){
    server.handleClient();

    if (formCheck) {
        formCheck = false;
        WiFi.disconnect();
        WiFi.begin(pendingSsid.c_str(), pendingPass.c_str());
        connectStart = millis();
    }
    if (netState == NET_CONNECTING) {
        if (WiFi.status() == WL_CONNECTED) {
            netState = NET_OK;
            WiFi.setSleep(false);
            Serial.print("Подключено, IP: ");
            Serial.println(WiFi.localIP());
        } else if (millis() - connectStart > 20000) {
            Serial.print("Статус Wi-Fi: ");
            Serial.println(WiFi.status());
            netState = NET_FAIL;
            WiFi.disconnect();
            Serial.println("Не удалось подключиться");
        }
    }

    keepConnection();
}