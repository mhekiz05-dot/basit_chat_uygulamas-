# Gerçek Zamanlı Sohbet Uygulaması (Node.js & Socket.IO)

Bu proje, Node.js ve Socket.IO teknolojilerini kullanarak sıfırdan geliştirdiğim, web tabanlı bir anlık mesajlaşma uygulamasıdır.



## 💬 Proje Hakkında

Bu proje, WebSocket tabanlı teknolojilerin ve olay-bazlı (event-driven) mimarinin temellerini uygulamalı olarak öğrenmek amacıyla geliştirilmiştir. Sunucu (Node.js) ve istemci (Vanilla JavaScript) arasında Socket.IO kütüphanesi ile anlık, çift yönlü bir iletişim kanalı kurulmuştur. Proje, modern bir chat uygulamasının temel özelliklerini barındırmaktadır.

## ✨ Öne Çıkan Özellikler

* **Gerçek Zamanlı Mesajlaşma:** WebSocket teknolojisi ile gecikmesiz ve anlık iletişim.
* **Kullanıcı Adı Belirleme:** Her kullanıcının sohbete katılırken bir isim belirlemesi.
* **Dinamik Kullanıcı Bildirimleri:** Sohbete yeni katılan veya sohbetten ayrılan kullanıcılar anında tüm istemcilere bildirilir.
* **"Kullanıcı Yazıyor..." Göstergesi:** Bir kullanıcı mesaj yazmaya başladığında, bu durum diğer kullanıcılara gerçek zamanlı olarak gösterilir.
* **Sunucu Taraflı Zaman Damgası:** Tüm kullanıcılar için tutarlı bir sohbet geçmişi sağlamak amacıyla mesaj zamanları sunucu tarafından belirlenir.

## 🛠️ Kullanılan Teknolojiler

* **Backend:** Node.js, Express.js
* **Gerçek Zamanlı İletişim:** Socket.IO
* **Frontend:** HTML5, CSS3, Vanilla JavaScript
* **Versiyon Kontrol:** Git, GitHub

## 🚀 Projeyi Yerel Makinede Çalıştırma

Bu projeyi kendi bilgisayarınızda denemek için aşağıdaki adımları izleyebilirsiniz.

### Gereksinimler

* [Node.js](https://nodejs.org/) (npm paketi ile birlikte gelir)
* [Git](https://git-scm.com/)

### Kurulum Adımları

1.  **Depoyu klonlayın:**
    ```sh
    git clone [https://github.com/SENIN-KULLANICI-ADIN/basit-chat-uygulamasi.git](https://github.com/SENIN-KULLANICI-ADIN/basit-chat-uygulamasi.git)
    ```

2.  **Proje klasörüne gidin:**
    ```sh
    cd basit-chat-uygulamasi
    ```

3.  **Gerekli npm paketlerini yükleyin:**
    ```sh
    npm install
    ```

4.  **Sunucuyu başlatın:**
    ```sh
    node index.js
    ```

5.  Uygulamayı görmek için tarayıcınızı açın ve `http://localhost:3000` adresine gidin.

## 🔮 Gelecek Geliştirmeleri

* [ ] Sohbet odaları özelliği
* [ ] Özel mesajlaşma
* [ ] Mesaj geçmişini bir veritabanında (MongoDB vb.) saklama
