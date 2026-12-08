/*TASK B: 
Shunday function tuzing,
 u 1ta string parametrga ega bolsin,
hamda osha stringda qatnashgan raqamlarni
 sonini bizga return qilsin.
MASALAN countDigits("ad2a54y79wet0sfgb9")
 7ni return qiladi.*/

/*function countDigits(string) {
  let count = 0;
  for (let i = 0; i < string.length; i++) {
    if (string[i] >= "0" && string[i] <= "9") {
      count++;
    }
  }
  return count;
}
console.log(countDigits("mongodb1atlas2node3va25"));*/







//console.log("MITASK: A");
/*TASK A
Harf sifatida kiritilgan birinchi parametr, 
kiritilgan ikkinchi parametr tarkibida nechta ekanligini qaytaruvchi
Funktsiya tuzing
Masalan: countLetter("e", "engineer")
'engineer' so'zi tarkibida 'e' harfi 3 marotaba takrorlanganligi uchun
3 sonini qaytaradi*/
/*function countLetter(harf, soz) {
    let count = 0;
    for(let i = 0; i < soz.length; i++) {
        if (soz[i] === harf) {
            count++;
        }
    }
    return count;
}
console.log("Masalani yechimi", countLetter("g", "engineer"));*/

/*console.log("Jack Ma maslahatlari");

const list = [
    "yaxshi talaba boling", // 0-20
    "togri boshliq tanlang va koproq hato qiling", // 20-30
    "ozingizga ishlashni biznesni boshlang", // 30-40
    "siz kuchli bolgan narsalarni qiling", // 40-50
    "yoshlarga investitsiya qiling", // 50-60
    "endi dam oling, foydasi yoq endi", // 60
];*/
  // Callback functions

/*function maslahatBering(a, callback) {
    if (typeof a !== "number") callback("insert a number", null);
    else if (a <= 20) callback(null, list[0]);
    else if (a > 20 && a <= 30) callback(null, list[1]);
    else if (a > 30 && a <= 40) callback(null, list[2]);
    else if (a > 40 && a <= 50) callback(null, list[3]);
    else if (a > 40 && a <= 60) callback(null, list[4]);
    else {
        
        setInterval(function () {
            callback(null, list[5]);
        }, 1000);

        setTimeout(function () {
            callback(null, list[5]);
        }, 5000);
    }
}
console.log('Passed here 0')
maslahatBering(65, (err, data) => {
    if (err) console.log("ERROR:", err);
    else {
    console.log("javob:", data);
    }
});
console.log("Passed here 1");*/

// Asynchronous functions : 1 and 2

/*async function maslahatBering(a) {
    if (typeof a !== "number") throw new Error("insert a number");
    else if (a <= 20) return list[0];
    else if (a > 20 && a <= 30) return list[1];
    else if (a > 30 && a <= 40) return list[2];
    else if (a > 40 && a <= 50) return list[3];
    else if (a > 50 && a <= 60) return list[4];
    else {
       return new Promise((resolve, reject) => {
        setTimeout(() => {              // setIntervalni ishlatish uchun biz callback function qollaymiz
            resolve(list[5]);
        }, 5000);
       });
    }
}*/

//ASYNCHRONOUS function with catch and then in pyramid style


/*console.log("passed here 0");

maslahatBering(20)
    .then((data) => {
        maslahatBering(30)
    .then((data) => {
        maslahatBering(40)
    .then((data) => {
        console.log("javob:", data);
    })
    .catch((err) => {
        console.log("ERROR:", err);
    });

console.log("passed here 1");
        console.log("javob:", data);
    })
    .catch((err) => {
        console.log("ERROR:", err);
    });

console.log("passed here 1");
        console.log("javob:", data);
    })
    .catch((err) => {
        console.log("ERROR:", err);
    });

console.log("passed here 1");*/

//ASYNCHRONOUS function with await in comfy style
/*async function run() {
    let javob = await maslahatBering(25);
    console.log(javob);
    javob = await maslahatBering(70);
    console.log(javob);
    javob = await maslahatBering(41);
    console.log(javob);
}
run();*/