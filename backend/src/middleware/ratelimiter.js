//path middleware -- logger.js
//btw belum gua tulis btw

import redisClient from "../config/redis.js";

const ratelimiter = async (req, res, next) => {
    const IP = req.ip  //kita liat ip user dan masukin ke variabel IP
    const key = `rate_limit${IP}`;   //lalu kita baut key untuk reids dengan ratelimit:ip_user
    const limit = 100;  //kasih limit atau batasan request 10 kali 
    const windowSeconds = 60;  //kitakasih jeda waktu blokir 1 menit

    //kita kasih blok try biar nanti kalau ada apa apa gak langsung gagal mulai backednnya
    try {
        const currentRequest = await redisClient.get(key);  //kita buat var hitung request buat  minta ke redis aapakah udah ada key yang di kasih di database
 
            if(currentRequest) {   //buat iff jika udah ada maka blok ini yang akan di eksekusi

                const numRequest = parseInt(currentRequest);  //lalu kita ubah value yang did apat dr datbase td yang bentuknay string jadi integer

                //lalu cek jika udah nyentuh limit valuenya maka blokir ip tersebut dna gak di kasih opsi next dan langsung return dan kasih pesan 
                if(numRequest >= limit){
                    return res.status(429).json({success: false, message: "Dont spammit, try after 1 menit from now"});
                }

                //jika belum limit maka kode ini yg akan di eksekusi krn ga ada returnya kan return di blok if di atas td dan ini fungsinya buat nambah value si ip tersebut  
                await redisClient.incr(key);

                //ini di eksekusi kalau belum ada key tadi di database maka di daftarkan di blok else ini
            }else {
                await redisClient.set(key, 1, {   //kita kasih key, value awal dan waktu expired nya TTl(time to live)
                    EX: windowSeconds
                });
            }

            // ini di eksekusi kalau ga ada yang limit maka ini yang di eksekusi 
            next();
    } catch (error) {  //ini di eksekusi kalau ada error apa apa di redisnya tp langsung next kan biar tetap jalan backendnnya gak mati atau crash 
        console.error("gagal memproses rate limiter", error);
        next();
    }
};

export default ratelimiter;




