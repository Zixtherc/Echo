#include <Arduino.h>
#include <WiFi.h>
#include "driver/i2s.h"

#include "network.h"

void setup() {
  Serial.begin(115200);
  
  startNet();
  initServer();

  i2s_config_t config = {
    .mode = (i2s_mode_t)(I2S_MODE_MASTER | I2S_MODE_RX),
    .sample_rate = 16000,
    .bits_per_sample = I2S_BITS_PER_SAMPLE_32BIT,
    .channel_format = I2S_CHANNEL_FMT_RIGHT_LEFT,
    .communication_format = I2S_COMM_FORMAT_STAND_I2S,
    .intr_alloc_flags = 0,
    .dma_buf_count = 8,
    .dma_buf_len = 256,
    .use_apll = false,
    .tx_desc_auto_clear = false,
    .fixed_mclk = 0
  };
  i2s_pin_config_t pins = {
    .bck_io_num = 26,
    .ws_io_num = 25,
    .data_out_num = I2S_PIN_NO_CHANGE,
    .data_in_num = 32
  };
  i2s_driver_install(I2S_NUM_0, &config, 0, NULL);
  i2s_set_pin(I2S_NUM_0, &pins);
}

void loop() {

  handleServer();

  int32_t s[512];
  int16_t out[256];
  size_t n = 0;
  i2s_read(I2S_NUM_0, s, sizeof(s), &n, portMAX_DELAY);

  int pairs = n / 8;
  for (int i = 0; i < pairs; i++) {
    int32_t v = s[i * 2] >> 16;
    if (v > 32767) v = 32767;
    if (v < -32768) v = -32768;
    out[i] = (int16_t)v;
  }
  sendAudio((const uint8_t*)out, pairs * 2);

}