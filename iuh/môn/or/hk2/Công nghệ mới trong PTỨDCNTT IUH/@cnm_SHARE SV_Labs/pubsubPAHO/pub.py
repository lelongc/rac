import paho.mqtt.client as mqtt

# Thông tin broker công cộng
broker = "test.mosquitto.org"
port = 1883  # Port mặc định cho MQTT
topic = "test/lan"  # Topic bạn muốn gửi tin nhắn đến

# Tạo client MQTT
client = mqtt.Client()

# Kết nối đến broker
client.connect(broker, port, 60)

# Gửi tin nhắn
message = "Xin chào, đây là tin nhắn từ Publisher coKhoa!"
client.publish(topic, message)

print(f"Đã gửi tin nhắn: '{message}' đến topic '{topic}'")

# Ngắt kết nối
client.disconnect()