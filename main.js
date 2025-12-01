



const teksScore = document.getElementById("text-scor");
const btnTambah = document.getElementById("btn-tambah");
const btnKurang = document.getElementById("btn-kurang");

let skor = 0;

btnTambah.addEventListener("click", () => {
    skor += 1;
    teksScore.innerText = skor;
    alert("skor bertambah 1")
})
 



