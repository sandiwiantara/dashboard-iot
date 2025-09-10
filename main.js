    function updateTime() {
      const now = new Date();
      const jam = now.toLocaleTimeString();
      const tanggal = now.toLocaleDateString('id-ID', {
        weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
      });
      document.getElementById("datetime").textContent = `${tanggal} - ${jam}`;
    }

    setInterval(updateTime, 1000);
    updateTime();



//  const client = mqtt.connect("wss://broker.hivemq.com:8884/mqtt");

//     client.on("connect", () => {
//       console.log("Terhubung ke MQTT broker");
//       client.subscribe("sensor/dht11", function (err) {
//         if (!err) {
//           console.log("Subscribed to topic: sensor/dht11");
//         }
//       });
//     });

//     client.on("message", (topic, message) => {
//       if (topic === "sensor/dht11") {
//         try {
//           const data = JSON.parse(message.toString());
//           if (data.suhu !== undefined && data.kelembapan !== undefined) {
//             // document.getElementById("suhu").textContent = data.suhu + " °C";
//               document.querySelector('#suhu').innerText = data.suhu;
//               document.querySelector('#humadity').innerText = data.kelembapan;
//             // document.getElementById("kelembapan").textContent = data.kelembapan + " %";
//           }
//         else{
//               document.querySelector('#suhu').innerText = '';
//             document.querySelector('#humadity').innerText = '';
//         }
//         } catch (error) {
//           console.error('gagal parse pesan MQTT', error)
//         }
//       }
//     });


// Update suhu dan kelembapan setiap detik
// setInterval(() => {
//   const listrik = document.querySelector("#watt");
//   const suhu = document.querySelector("#suhu");
//   const kelembapan = document.querySelector("#humadity");

//   if (suhu && kelembapan) {
//     listrik.innerText = Math.floor(Math.random() * 4000) + 100;
//     suhu.innerText = Math.floor(Math.random() * 50);
//     kelembapan.innerText = Math.floor(Math.random() * 95);
//   }
// }, 1000);

// Animasikan ikon WiFi
const wifii = setInterval(() => {
  const off = document.querySelector("i");
  if (off) {
    setTimeout(() => {
      off.className = "bi bi-wifi-1";
    }, 0);
    setTimeout(() => {
      off.className = "bi bi-wifi-2";
    }, 500);
    setTimeout(() => {
      off.className = "bi bi-wifi";
    }, 1000);
  }
}, 1500);

// wifii();

setTimeout(() => {
  clearInterval(wifii);
},10000);



    const broker = 'wss://broker.hivemq.com:8884/mqtt';
    const client = mqtt.connect(broker);

    client.on('connect', () => {
      client.subscribe('sensor/dht11');
      client.subscribe('pzem/daya');
      client.subscribe('relay_sandi/1');
      client.subscribe('relay_sandi/2');
      client.subscribe('relay_sandi/3');
      client.subscribe('relay_sandi/4');
      console.log('✅ Tersambung ke MQTT broker');
    });

    // sensor suhu
    client.on('message', (topic, message) => {
      const data = JSON.parse(message.toString());
      if (topic === 'sensor/dht11') {
          document.getElementById('suhu').innerText = data.suhu.toFixed(1);
          document.getElementById('humadity').innerText = data.kelembapan.toFixed(1);
        } 
      if (topic === 'pzem/daya') document.querySelector('#daya').innerText = data.toFixed(1);
    });

    // sensor PZEMM0040
    // client.on('message', function(topic, message) {
    //   if (topic === 'pzem/daya') {
    //     try {
    //     const dataPzem = JSON.parse(message.toString());
    //     document.querySelector('#daya').innerText = dataPzem.power.toFixed(1);
    //   } catch (err) {
    //         console.error('Data tidak valid:', err);
    //   }
    //   }
    // });



  function button() {
  const btn = document.querySelectorAll(".btn");

  btn.forEach((button, index) => {
    button.onclick = () => {
      const topic = `relay_sandi/${index + 1}`;
      const isOn = button.classList.toggle("btn-on"); // toggle class

      const status = isOn ? "ON" : "OFF";
      client.publish(topic, status);
      console.log(`${topic} ${status}`);
    };
  });
}


    button();