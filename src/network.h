#ifndef NETWORK_H
#define NETWORK_H

#include <WiFi.h>
#include <WebServer.h>

void startNet(
    const char* ssid = "Echo-V1q",
    const char* password = "echo_version1"
);

void initServer();
void handleServer();
void keepConnection();
void sendAudio(const uint8_t* data, size_t len);

#endif