// 1. Gerekli modülleri çağırıyoruz
const express = require('express');
const app = express();
const http = require('http');
const server = http.createServer(app);
const { Server } = require("socket.io");
const io = new Server(server);

// 2. Ana dizin için bir route oluşturuyoruz
app.get('/', (req, res) => {
  res.sendFile(__dirname + '/index.html');
});

// 3. Socket.IO bağlantı mantığı
io.on('connection', (socket) => {
  console.log('Bir kullanıcı bağlandı.');

  // YENİ: İstemciden 'kullanici katildi' olayını dinle
  socket.on('kullanici katildi', (username) => {
    socket.username = username; // Bu sokete kullanıcı adını kaydediyoruz.
    // Diğer herkese (bağlanan kişi hariç) haber ver
    socket.broadcast.emit('kullanici baglandi mesaji', username);
  });

  // 'chat message' olayını dinle (Bu kısım sende zaten vardı)
  socket.on('chat message', (data) => {
    const now = new Date();
    const timeString = now.toLocaleTimeString('tr-TR', {
      hour: '2-digit',
      minute: '2-digit'
    });
    const messageDataWithTime = {
      user: data.user,
      message: data.message,
      time: timeString
    };
    console.log(`mesaj (${messageDataWithTime.user} - ${messageDataWithTime.time}): ${messageDataWithTime.message}`);
    io.emit('chat message', messageDataWithTime);
  });
  
  // YENİ: Bir kullanıcı yazdığında bunu diğerlerine duyur
  socket.on('typing', (username) => {
    socket.broadcast.emit('user typing', username);
  });

  // GÜNCELLENDİ: Kullanıcı ayrıldığında çalışacak kod
  socket.on('disconnect', () => {
    // Eğer kullanıcı, adını girdikten sonra ayrıldıysa
    if (socket.username) {
      console.log(`${socket.username} adlı kullanıcı ayrıldı.`);
      // Kalan herkese haber ver
      socket.broadcast.emit('kullanici ayrildi mesaji', socket.username);
    } else {
      console.log('İsimsiz bir kullanıcı ayrıldı.');
    }
  });
});

// 4. Sunucuyu dinlemeye başlıyoruz
const PORT = 3000;
server.listen(PORT, () => {
  console.log(`Sunucu ${PORT} portunda çalışıyor...`);
});